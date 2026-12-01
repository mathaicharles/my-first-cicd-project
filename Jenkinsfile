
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
                echo 'Installing dependencies...'
                bat 'npm ci'
            }
        }

        stage('Run Automated Tests') {
            steps {
                echo 'Running Jest tests...'
                bat 'npm test'
            }
        }
    }

    post {
        always {
            echo 'Publishing Jest test results...'
            junit 'reports/junit.xml'

            echo 'Archiving build artifacts...'
            archiveArtifacts artifacts: 'artifacts/**, reports/**',
                             allowEmptyArchive: true
        }

        success {
            echo 'All automation tests passed!'
        }

        failure {
            echo 'Pipeline failed. Check the test results.'
        }
    }
}
