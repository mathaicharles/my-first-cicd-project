
pipeline {
    agent any

    environment {
        APP_ENV = 'QA'
        APP_URL = 'https://qa.example.com'
    }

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

        stage('Verify Environment') {
            steps {
                echo 'Checking environment configuration...'
                bat 'node -e "console.log(\'Environment:\', process.env.APP_ENV); console.log(\'Application URL:\', process.env.APP_URL)"'
            }
        }
stage('Verify Secure Credential') {
    steps {
        echo 'Checking Jenkins credential...'

        withCredentials([
            string(
                credentialsId: 'demo-api-token',
                variable: 'API_TOKEN'
            )
        ]) {
            bat '''
                if defined API_TOKEN (
                    echo API token is available
                ) else (
                    echo API token is missing
                )
            '''
        }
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
        always {
            junit 'reports/junit.xml'

            archiveArtifacts artifacts: 'artifacts/**, reports/**',
                             allowEmptyArchive: true
        }

        success {
            echo 'All automation tests passed!'
        }

        failure {
            echo 'Pipeline failed. Check the logs.'
        }
    }
}
