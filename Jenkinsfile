pipeline {
    agent any

    tools {
        nodejs 'Node20'
    }

    stages {
        stage('Install Dependencies') {
            steps {
                sh 'node -v'
                sh 'npm -v'
                sh 'npm install --legacy-peer-deps'
            }
        }

        stage('Run Application') {
            steps {
                sh 'node index.js'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t website-scraper:latest .'
            }
        }
    }
}