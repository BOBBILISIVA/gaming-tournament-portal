# Gaming Tournament Portal - Docker Deployment Guide

This guide explains how to deploy the Gaming Tournament Portal using Docker and Docker Compose.

## 🏗️ Architecture

The application consists of the following services:

- **Frontend**: React application served via Nginx
- **Backend**: Spring Boot REST API
- **Database**: MySQL 8.0
- **Reverse Proxy**: Nginx (load balancer)
- **Cache**: Redis (optional)

## 📋 Prerequisites

- Docker Desktop 4.0+ 
- Docker Compose 2.0+
- 4GB+ RAM
- 10GB+ free disk space

## 🚀 Quick Start

### Production Deployment

1. **Clone the repository** (if not already done)
   ```bash
   git clone <repository-url>
   cd gaming-tournament-portal
   ```

2. **Configure environment** (optional)
   ```bash
   cp .env.example .env
   # Edit .env file with your configurations
   ```

3. **Deploy using Windows script**
   ```cmd
   deploy-prod.bat
   ```

   **Or manually using Docker Compose:**
   ```bash
   docker-compose -f docker-compose.prod.yml up --build -d
   ```

4. **Access the application**
   - Frontend: http://localhost
   - API: http://localhost/api
   - Admin Panel: http://localhost (login with admin/Admin@101)

### Development Deployment

1. **Start development environment**
   ```cmd
   deploy-dev.bat
   ```

   **Or manually:**
   ```bash
   docker-compose -f docker-compose.dev.yml up --build -d
   ```

2. **Access development services**
   - Frontend: http://localhost:3000 (with hot reload)
   - Backend: http://localhost:9090 (with hot reload)
   - Database: localhost:3306

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# Database Configuration
DB_ROOT_PASSWORD=Siva@2005
DB_NAME=tournament_db
DB_USERNAME=tournament_user
DB_PASSWORD=tournament_pass

# JWT Configuration
JWT_SECRET=yourSuperSecureJWTSecretKeyThatIsAtLeast32BytesLongForHMAC256

# Frontend Configuration
VITE_API_BASE_URL=http://localhost/api
VITE_APP_TITLE=Gaming Tournament Portal
```

### Database Configuration

The MySQL database is automatically initialized with:
- Database: `tournament_db`
- Admin user: `admin` / `Admin@101`
- Sample data for testing

## 📊 Service Management

### View Service Status
```bash
docker-compose -f docker-compose.prod.yml ps
```

### View Logs
```bash
# All services
docker-compose -f docker-compose.prod.yml logs -f

# Specific service
docker-compose -f docker-compose.prod.yml logs -f backend
```

### Restart Services
```bash
# All services
docker-compose -f docker-compose.prod.yml restart

# Specific service
docker-compose -f docker-compose.prod.yml restart backend
```

### Stop Services
```bash
docker-compose -f docker-compose.prod.yml down
```

### Update Application
```bash
# Pull latest code and rebuild
git pull
docker-compose -f docker-compose.prod.yml down
docker-compose -f docker-compose.prod.yml up --build -d
```

## 🔍 Troubleshooting

### Common Issues

1. **Port conflicts**
   - Ensure ports 80, 3000, 9090, 3306 are not in use
   - Modify port mappings in docker-compose files if needed

2. **Database connection issues**
   - Wait for MySQL to fully initialize (can take 30-60 seconds)
   - Check database logs: `docker-compose logs mysql`

3. **Frontend not loading**
   - Check if backend is healthy: `docker-compose ps`
   - Verify API connectivity: `curl http://localhost/api/auth/check-username/test`

4. **Memory issues**
   - Ensure Docker has at least 4GB RAM allocated
   - Consider adding swap if running on limited resources

### Health Checks

All services include health checks. Check status:
```bash
docker-compose ps
```

Healthy services show "Up (healthy)".

### Debug Mode

For development with debug capabilities:
```bash
# Backend debug port 5005 available
docker-compose -f docker-compose.dev.yml up -d
```

## 📈 Performance Optimization

### Production Optimizations

1. **Enable resource limits**
   ```yaml
   deploy:
     resources:
       limits:
         memory: 1G
         cpus: '0.5'
   ```

2. **Configure Redis caching**
   - Uncomment Redis service in docker-compose.prod.yml
   - Configure Spring to use Redis for session storage

3. **SSL/HTTPS Setup**
   - Obtain SSL certificates
   - Update nginx.conf to enable HTTPS
   - Modify docker-compose to mount certificates

### Scaling

Scale specific services:
```bash
# Scale backend instances
docker-compose -f docker-compose.prod.yml up --scale backend=3 -d
```

## 🔐 Security

### Production Security Checklist

- [ ] Change default database passwords
- [ ] Update JWT secret key
- [ ] Enable HTTPS with valid certificates
- [ ] Configure firewall rules
- [ ] Set up regular database backups
- [ ] Enable container security scanning
- [ ] Use secrets management for sensitive data

### Database Backup

```bash
# Create backup
docker exec tournament_mysql mysqldump -u root -p tournament_db > backup.sql

# Restore backup
docker exec -i tournament_mysql mysql -u root -p tournament_db < backup.sql
```

## 📚 Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Spring Boot Docker Guide](https://spring.io/guides/gs/spring-boot-docker/)
- [React Production Build](https://create-react-app.dev/docs/production-build/)

## 🆘 Support

If you encounter issues:

1. Check service logs: `docker-compose logs -f`
2. Verify environment configuration
3. Ensure all prerequisites are met
4. Check Docker resources (CPU, Memory, Disk)

For additional support, please refer to the project documentation or create an issue in the repository.