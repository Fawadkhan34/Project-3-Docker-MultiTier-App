pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Prepare Environment') {
            steps {
                withCredentials([
                    string(
                        credentialsId: 'mysql-app-password',
                        variable: 'DB_PASS'
                    )
                ]) {
                    sh '''
                        set +x
                        umask 077

                        printf 'MYSQL_ROOT_PASSWORD=%s\\n' "$DB_PASS" > .env

                        cat > backend/.env <<EOFENV
DB_HOST=db
DB_USER=root
DB_PASSWORD=$DB_PASS
DB_NAME=devopsdb
EOFENV

                        printf 'REACT_APP_API_URL=http://3.104.66.22:5000\\n' > frontend/.env
                    '''
                }
            }
        }

        stage('Build and Deploy') {
            steps {
                sh '''
                    set -e
                    docker compose -p project-3-docker-multitier-app up -d --build
                '''
            }
        }

        stage('Health Check') {
            steps {
                sh '''
                    set -e

                    for i in $(seq 1 30); do
                        if curl -fsS http://localhost/ >/dev/null &&
                           curl -fsS http://localhost:5000/health >/dev/null; then
                            echo "Frontend and backend are healthy!"
                            exit 0
                        fi

                        echo "Waiting for application..."
                        sleep 5
                    done

                    echo "Application health check failed."
                    exit 1
                '''
            }
        }
    }

    post {
        always {
            sh '''
                rm -f .env backend/.env frontend/.env
            '''
        }

        success {
            echo 'CI/CD deployment completed successfully!'
        }

        failure {
            echo 'CI/CD pipeline failed. Check the console output.'
        }
    }
}
