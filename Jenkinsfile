pipeline {
    agent any

    environment {
        SONAR_SCANNER_HOME = tool 'SonarScanner'
    }

    stages {
        stage('Checkout Source Code') {
            steps {
                git 'https://github.com/YOUR_USERNAME/StudentManagementSystem.git' // Replace with your repository URL
            }
        }

        stage('Install Dependencies') {
            steps {
                script {
                    echo 'Installing Python dependencies...'
                    sh 'pip install -r backend/requirements.txt'
                }
            }
        }

        stage('SonarQube Analysis') {
            steps {
                script {
                    echo 'Running SonarQube analysis...'
                    withSonarQubeEnv('SonarQube') {
                        sh "${SONAR_SCANNER_HOME}/bin/sonar-scanner"
                    }
                }
            }
        }

        stage('Docker Build') {
            steps {
                script {
                    echo 'Building Docker image...'
                    sh 'docker build -t student-management-system .'
                }
            }
        }
        
        stage('Success Message') {
            steps {
                echo 'Pipeline executed successfully!'
            }
        }
    }

    post {
        always {
            echo 'Pipeline finished.'
        }
        success {
            echo 'Congratulations! The pipeline succeeded.'
        }
        failure {
            echo 'Pipeline failed. Please check the logs.'
        }
    }
}
