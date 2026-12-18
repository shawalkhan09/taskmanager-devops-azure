pipeline {
  agent any

  options {
    timestamps()
    timeout(time: 25, unit: 'MINUTES')
  }

  triggers {
    pollSCM('H/2 * * * *')
  }

  environment {
    IMAGE = 'shawalkhan09/taskmanager'
    APP_NAME = 'taskmanager-tayyaba0621'
    RESOURCE_GROUP = 'rg-taskmanager'
    AZURE_CONFIG_DIR = "${WORKSPACE}/.azure"
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
        script {
          env.GIT_SHORT = sh(script: 'git rev-parse --short=7 HEAD', returnStdout: true).trim()
          env.TAG = "jenkins-${env.BUILD_NUMBER}-${env.GIT_SHORT}"
        }
        echo "Image tag: ${env.TAG}"
      }
    }

    stage('Install Dependencies') {
      steps { sh 'npm ci' }
    }

    stage('Build') {
      steps { sh 'npm run lint' }
    }

    stage('Test') {
      steps { sh 'npm test' }
    }

    stage('Docker Build') {
      steps {
        sh '''
          docker build --platform linux/amd64 \
            --build-arg APP_VERSION=$TAG \
            -t $IMAGE:$TAG -t $IMAGE:latest .
        '''
      }
    }

    stage('Publish') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub', usernameVariable: 'DH_USER', passwordVariable: 'DH_PASS')]) {
          sh '''
            echo "$DH_PASS" | docker login -u "$DH_USER" --password-stdin
            docker push $IMAGE:$TAG
            docker push $IMAGE:latest
            docker logout
          '''
        }
      }
    }

    stage('Deploy to Azure') {
      steps {
        withCredentials([
          string(credentialsId: 'azure-client-id', variable: 'AZ_CLIENT'),
          string(credentialsId: 'azure-sp-secret', variable: 'AZ_SECRET'),
          string(credentialsId: 'azure-tenant-id', variable: 'AZ_TENANT'),
          string(credentialsId: 'azure-subscription-id', variable: 'AZ_SUB')
        ]) {
          sh '''
            az login --service-principal -u "$AZ_CLIENT" -p "$AZ_SECRET" --tenant "$AZ_TENANT" -o none
            az account set --subscription "$AZ_SUB"
            az webapp config container set -g $RESOURCE_GROUP -n $APP_NAME \
              --container-image-name docker.io/$IMAGE:$TAG -o none
            az webapp config appsettings set -g $RESOURCE_GROUP -n $APP_NAME \
              --settings APP_VERSION=$TAG -o none
            az logout
          '''
        }
      }
    }

    stage('Verify') {
      steps {
        sh '''
          HOST=$(echo "$APP_NAME.azurewebsites.net")
          for i in $(seq 1 30); do
            V=$(curl -s https://$HOST/api/version || true)
            echo "Attempt $i: $V"
            echo "$V" | grep -q "$TAG" && break
            if [ $i -eq 30 ]; then echo "Version $TAG never appeared"; exit 1; fi
            sleep 10
          done
          curl -sf https://$HOST/health
        '''
      }
    }
  }

  post {
    always { sh 'rm -rf "$AZURE_CONFIG_DIR" || true' }
  }
}