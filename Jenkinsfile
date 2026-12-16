
pipeline {
    agent any

    environment {
        DOCKER_IMAGE = 'saitejahr1100/crypto-tracker'
        KUBECONFIG = '/var/lib/jenkins/.kube/config'
        HELM_CHART = 'helm/crypto-tracker'
        K8S_NAMESPACE = 'crypto-helm-test'
        HELM_RELEASE = 'crypto-tracker-test'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
                echo 'GitHub source code downloaded successfully'
            }
        }

        stage('Verify') {
            steps {
                sh 'git --version'
                sh 'node --version'
                sh 'npm --version'
                sh 'docker --version'
                sh 'helm version'
                sh 'kubectl version --client'
                sh 'pwd'
                sh 'ls -la'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Run Tests with Coverage') {
            steps {
                sh 'CI=true npm test -- --coverage --watchAll=false --runInBand'
                sh 'test -s coverage/lcov.info'
                echo 'Jest tests passed and coverage report generated'
            }
        }

        stage('Build React App') {
            steps {
                sh 'npm run build'
            }
        }

        stage('SonarQube Analysis') {
            steps {
                script {
                    def scannerHome = tool 'SonarScanner'

                    withSonarQubeEnv('SonarQube') {
                        sh """
                            ${scannerHome}/bin/sonar-scanner \
                            -Dsonar.projectKey=crypto-tracker \
                            -Dsonar.projectName="Crypto Tracker" \
                            -Dsonar.sources=src \
                            -Dsonar.tests=src \
                            -Dsonar.test.inclusions=**/*.test.js \
                            -Dsonar.exclusions=**/node_modules/**,**/build/**,**/coverage/**,**/*.test.js \
                            -Dsonar.javascript.lcov.reportPaths=coverage/lcov.info
                        """
                    }
                }
            }
        }

        stage('Quality Gate') {
            steps {
                timeout(time: 5, unit: 'MINUTES') {
                    waitForQualityGate abortPipeline: true
                }
            }
        }

        stage('Docker Build') {
            steps {
                sh '''
                    docker build \
                        -t crypto-tracker:latest \
                        -t ${DOCKER_IMAGE}:${BUILD_NUMBER} .
                '''
                echo 'Docker image built with latest and build-number tags'
            }
        }

        stage('Docker Push') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-creds',
                    usernameVariable: 'DOCKERHUB_USER',
                    passwordVariable: 'DOCKERHUB_TOKEN'
                )]) {
                    sh '''
                        set -e

                        echo "$DOCKERHUB_TOKEN" | docker login \
                            -u "$DOCKERHUB_USER" --password-stdin

                        docker tag crypto-tracker:latest ${DOCKER_IMAGE}:latest

                        docker push ${DOCKER_IMAGE}:latest
                        docker push ${DOCKER_IMAGE}:${BUILD_NUMBER}

                        docker logout
                    '''
                }
            }
        }

        stage('Deploy to EC2') {
            steps {
                sh '''
                    set -e

                    docker pull ${DOCKER_IMAGE}:latest

                    docker rm -f crypto-tracker-test || true

                    docker run -d \
                        --name crypto-tracker-test \
                        -p 8081:80 \
                        --restart unless-stopped \
                        ${DOCKER_IMAGE}:latest

                    echo "Waiting for application to become ready..."

                    for i in $(seq 1 15); do
                        if curl -fsS http://localhost:8081 > /dev/null; then
                            echo "Application is responding successfully"
                            exit 0
                        fi

                        echo "Waiting for application... attempt $i"
                        sleep 2
                    done

                    echo "Application failed to respond"
                    docker logs crypto-tracker-test
                    exit 1
                '''

                echo 'Application deployed and verified successfully on EC2'
            }
        }

        stage('Deploy to Kubernetes with Helm') {
            steps {
                sh '''
                    set -e

                    echo "Checking Kubernetes cluster..."
                    kubectl get nodes

                    echo "Deploying application with Helm..."

                    helm upgrade --install ${HELM_RELEASE} ${HELM_CHART} \
                        --namespace ${K8S_NAMESPACE} \
                        --create-namespace \
                        --set image.repository=${DOCKER_IMAGE} \
                        --set image.tag=${BUILD_NUMBER} \
                        --wait \
                        --timeout 180s

                    echo "Checking Kubernetes deployment..."

                    kubectl rollout status deployment/${HELM_RELEASE} \
                        -n ${K8S_NAMESPACE} \
                        --timeout=180s

                    kubectl get pods,services -n ${K8S_NAMESPACE}

                    echo "Helm deployment completed successfully"
                '''
            }
        }
    }
}
