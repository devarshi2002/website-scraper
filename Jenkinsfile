pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out source code'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm run build'
                bat 'npm install --legacy-peer-deps'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t website-scraper:latest .'
            }
        }

        stage('List Images') {
            steps {
                sh 'docker images'
            }
        }
    }
}