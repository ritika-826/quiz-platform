pipeline {

    agent any

    stages {

        stage('Clone Repository') {

            steps {

                git 'https://github.com/yourrepo/quiz-platform.git'
            }
        }

        stage('Install Dependencies') {

            steps {

                sh 'cd backend && npm install'
            }
        }

        stage('Build Docker Image') {

            steps {

                sh 'docker build -t quiz-platform -f docker/Dockerfile .'
            }
        }

        stage('Run Containers') {

            steps {

                sh 'docker-compose up -d'
            }
        }
    }
}