# CI/CD Pipeline Setup

This document explains the CI/CD pipeline setup for the Gaming Tournament Portal.

## Pipeline Overview

The CI/CD pipeline is built using GitHub Actions and includes the following workflows:

### 1. Main CI/CD Pipeline (`ci-cd.yml`)
**Triggers:** Push to `main` or `develop` branches, Pull requests to `main`

**Jobs:**
- **Frontend Build & Test**: TypeScript compilation, linting, building
- **Backend Build & Test**: Java compilation, Maven tests, JAR building
- **Security Scan**: Trivy vulnerability scanning
- **Docker Build & Push**: Build and push images to GitHub Container Registry
- **Deploy Production**: Deploy to production environment (main branch only)
- **Cleanup**: Remove old container images

### 2. Development Build (`dev-build.yml`)
**Triggers:** Push to feature branches, Pull requests to `develop`

**Jobs:**
- **Validate**: Quick validation of frontend and backend
- **Code Quality**: ESLint, SonarCloud analysis

### 3. Release Pipeline (`release.yml`)
**Triggers:** GitHub releases

**Jobs:**
- **Release Build**: Build and tag Docker images with release versions
- **Generate Changelog**: Automatic changelog generation

## Setup Instructions

### 1. Repository Secrets

Add the following secrets to your GitHub repository (`Settings` > `Secrets and variables` > `Actions`):

#### Required Secrets:
```
DB_ROOT_PASSWORD=your_database_root_password
DB_PASSWORD=your_database_user_password
JWT_SECRET=your_jwt_secret_key_at_least_32_characters_long
```

#### Optional Secrets:
```
SONAR_TOKEN=your_sonarcloud_token
SLACK_WEBHOOK_URL=your_slack_webhook_for_notifications
```

### 2. GitHub Container Registry

The pipeline automatically pushes Docker images to GitHub Container Registry (GHCR). No additional setup required - it uses the `GITHUB_TOKEN` automatically provided by GitHub Actions.

### 3. SonarCloud Setup (Optional)

1. Go to [SonarCloud](https://sonarcloud.io/)
2. Sign up with your GitHub account
3. Import your repository
4. Get your project token
5. Add `SONAR_TOKEN` to repository secrets

### 4. Slack Notifications (Optional)

1. Create a Slack webhook URL
2. Add `SLACK_WEBHOOK_URL` to repository secrets

## Deployment Flow

### Development Flow:
```
Feature Branch → Pull Request → Code Review → Merge to develop → Automated Testing
```

### Production Flow:
```
develop → Pull Request → Code Review → Merge to main → Build → Test → Deploy → Notify
```

### Release Flow:
```
main → Create Release → Build Release Images → Generate Changelog
```

## Container Images

Images are pushed to GitHub Container Registry:
- `ghcr.io/bobbilisiva/gaming-tournament-portal-backend`
- `ghcr.io/bobbilisiva/gaming-tournament-portal-frontend`

### Image Tags:
- `latest` - Latest main branch build
- `develop` - Latest develop branch build
- `v1.0.0` - Release versions
- `main-abc123` - Commit SHA tags

## Environment Variables

### Production Environment:
```bash
DB_ROOT_PASSWORD=<secure_password>
DB_NAME=tournament_db
DB_USERNAME=tournament_user
DB_PASSWORD=<secure_password>
JWT_SECRET=<32_character_secret>
```

## Monitoring and Health Checks

The pipeline includes comprehensive health checks:
- **Backend**: HTTP health endpoint
- **Frontend**: HTTP accessibility check
- **Database**: MySQL ping test
- **Redis**: Redis ping test
- **Nginx**: HTTP proxy test

## Dependency Management

Dependabot is configured to automatically:
- Update npm dependencies (frontend)
- Update Maven dependencies (backend)
- Update Docker base images
- Update GitHub Actions versions

## Security Features

- **Vulnerability Scanning**: Trivy scans for security vulnerabilities
- **Dependency Updates**: Automated security updates via Dependabot
- **Secret Management**: All sensitive data stored in GitHub Secrets
- **Container Security**: Multi-stage builds, non-root users

## Manual Deployment

To deploy manually using the CI images:

```bash
# Login to GitHub Container Registry
echo $CR_PAT | docker login ghcr.io -u USERNAME --password-stdin

# Pull and run with CI compose file
docker-compose -f docker-compose.ci.yml pull
docker-compose -f docker-compose.ci.yml up -d
```

## Troubleshooting

### Common Issues:

1. **Build Failures**:
   - Check Node.js/Java versions
   - Verify dependency cache
   - Review error logs

2. **Deployment Failures**:
   - Verify all secrets are set
   - Check container registry permissions
   - Verify health check endpoints

3. **Security Scan Failures**:
   - Review Trivy scan results
   - Update vulnerable dependencies
   - Check for security advisories

### Getting Help:

1. Check the Actions tab for detailed logs
2. Review the specific job that failed
3. Check container logs if deployment succeeded but app isn't working

## Performance Optimization

The pipeline includes several optimizations:
- **Caching**: Docker layer caching, npm/Maven dependency caching
- **Parallel Jobs**: Frontend and backend build in parallel
- **Artifact Reuse**: Build artifacts shared between jobs
- **Cleanup**: Automatic cleanup of old images

## Maintenance

### Regular Tasks:
- Monitor Dependabot PRs and merge when appropriate
- Review security scan results
- Update pipeline configurations as needed
- Monitor deployment success rates

### Quarterly Tasks:
- Review and update base Docker images
- Update GitHub Actions versions
- Review security configurations
- Performance optimization review