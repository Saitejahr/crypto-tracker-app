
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

        stage('Build React App') {
            steps {
                sh 'npm run build'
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

                    curl -f http://localhost:8081
                '''
                echo 'Application deployed successfully to EC2'
            }
        }
    }
}
