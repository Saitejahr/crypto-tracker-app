
pipeline {
    agent any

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

        stage('Docker Build') {
            steps {
                sh 'docker build -t crypto-tracker:latest .'
                echo 'Docker image built successfully'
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
                        echo "$DOCKERHUB_TOKEN" | docker login -u "$DOCKERHUB_USER" --password-stdin

                        docker tag crypto-tracker:latest saitejahr1100/crypto-tracker:latest

                        docker push saitejahr1100/crypto-tracker:latest

                        docker logout
                    '''
                }
            }
        }

        stage('Deploy to EC2') {
            steps {
                sh '''
                    docker pull saitejahr1100/crypto-tracker:latest

                    docker rm -f crypto-tracker-test || true

                    docker run -d \
                        --name crypto-tracker-test \
                        -p 8081:80 \
                        --restart unless-stopped \
                        saitejahr1100/crypto-tracker:latest

                    echo "Waiting for application to become ready..."

                    for i in $(seq 1 15); do
                        if curl -fsS http://localhost:8081; then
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
    }
}
