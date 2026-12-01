pipeline {
    agent any

    options {
        skipDefaultCheckout(true)
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Downloading source code...'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing npm dependencies...'
                bat 'npm ci'
            }
        }

        stage('Run Automated Tests') {
            steps {
                echo 'Running Jest automation tests...'
                bat 'npm test'
            }
        }
    }

    post {
        success {
            echo 'SUCCESS: All automation tests passed!'
        }

        failure {
            echo 'FAILURE: Please check the pipeline logs.'
        }

        always {
            echo 'Pipeline execution completed.'
        }
    }
}