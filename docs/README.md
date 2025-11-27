# Gaming Tournament Portal

A full-stack web application for managing gaming tournaments, built with modern technologies and best practices.

## 🏗️ Architecture

This application follows a microservices-inspired architecture with clear separation of concerns:

- **Frontend**: React + Vite + Tailwind CSS + Axios
- **Backend**: Spring Boot + Spring Security + Spring Data JPA
- **Database**: MySQL with proper schema design
- **Deployment**: Docker + Docker Compose
- **CI/CD**: GitHub Actions with AWS EC2 deployment

## 📁 Project Structure

```
gaming-tournament-portal/
├── backend/                    # Spring Boot application
│   ├── src/main/java/com/gaming/tournament/
│   │   ├── controller/        # REST controllers
│   │   ├── entity/           # JPA entities
│   │   ├── repository/       # Data repositories
│   │   ├── service/          # Business logic
│   │   ├── security/         # Security configuration
│   │   └── dto/              # Data transfer objects
│   ├── src/main/resources/   # Configuration files
│   └── pom.xml              # Maven dependencies
├── frontend/                 # React application
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── hooks/          # Custom React hooks
│   │   └── utils/          # Utility functions
│   ├── public/             # Static assets
│   └── package.json        # Node.js dependencies
├── database/               # Database scripts
│   ├── init.sql           # Database initialization
│   └── seed.sql           # Sample data
├── docker/                # Docker configuration
│   ├── dockerfile         # Application container
│   ├── docker-compose.yml # Multi-container setup
│   └── nginx.conf        # Web server config
├── ci-cd/                # CI/CD pipeline
│   ├── .github/workflows/
│   └── scripts/
└── docs/                 # Documentation
    └── README.md         # This file
```

## 🚀 Features

### User Management
- User registration and authentication
- JWT-based authentication with role-based access control
- User profiles with gaming statistics
- Password encryption and security

### Tournament Management
- Create and manage tournaments
- Multiple game types support
- Tournament registration and participation
- Real-time tournament status updates
- Bracket generation and match scheduling

### Match Management
- Automated match creation
- Score tracking and reporting
- Match history and statistics
- Winner determination and advancement

### Admin Features
- User management dashboard
- Tournament oversight
- System monitoring
- Analytics and reporting

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern JavaScript library for building user interfaces
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API communication
- **React Router** - Client-side routing
- **React Hook Form** - Performant forms with easy validation

### Backend
- **Spring Boot 3.1** - Java framework for building web applications
- **Spring Security** - Authentication and authorization framework
- **Spring Data JPA** - Data access abstraction
- **MySQL** - Relational database management system
- **JWT** - JSON Web Tokens for authentication
- **Maven** - Dependency management and build tool

### DevOps & Deployment
- **Docker** - Containerization platform
- **Docker Compose** - Multi-container orchestration
- **GitHub Actions** - CI/CD pipeline automation
- **AWS EC2** - Cloud deployment platform
- **Nginx** - Web server and reverse proxy

## 🗄️ Database Schema

### Core Entities

#### User
- id (Primary Key)
- username (Unique)
- email (Unique)
- password (Encrypted)
- firstName, lastName
- role (USER, ADMIN, ORGANIZER)
- createdAt, updatedAt
- isActive

#### Tournament
- id (Primary Key)
- name
- description
- gameType (LOL, CSGO, VALORANT, etc.)
- status (UPCOMING, ONGOING, COMPLETED, CANCELLED)
- maxParticipants
- currentParticipants
- startDate, endDate
- createdBy (Foreign Key to User)
- createdAt, updatedAt

#### Match
- id (Primary Key)
- tournamentId (Foreign Key to Tournament)
- player1Id, player2Id (Foreign Key to User)
- status (PENDING, IN_PROGRESS, COMPLETED)
- winnerId (Foreign Key to User)
- score
- scheduledAt
- completedAt

### Relationships
- User ↔ Tournament: Many-to-Many (participants)
- User → Tournament: One-to-Many (created tournaments)
- Tournament → Match: One-to-Many
- User → Match: Many-to-Many (as players)

## 🚀 Quick Start

### Prerequisites
- Java 17 or higher
- Node.js 18 or higher
- MySQL 8.0 or higher
- Docker and Docker Compose
- Git

### Local Development Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd gaming-tournament-portal
   ```

2. **Backend Setup**
   ```bash
   cd backend
   ./mvnw clean install
   ./mvnw spring-boot:run
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. **Database Setup**
   ```bash
   cd database
   mysql -u root -p < init.sql
   mysql -u root -p < seed.sql
   ```

5. **Docker Setup (Alternative)**
   ```bash
   cd docker
   docker-compose up -d
   ```

## 🔧 Configuration

### Environment Variables

Create `.env` files in respective directories:

**Backend (.env)**
```properties
DB_HOST=localhost
DB_PORT=3306
DB_NAME=tournament_db
DB_USERNAME=root
DB_PASSWORD=password

JWT_SECRET=your-secret-key
JWT_EXPIRATION=86400000

SPRING_PROFILES_ACTIVE=dev
```

**Frontend (.env)**
```env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_APP_NAME=Gaming Tournament Portal
```

### Database Configuration

Update `backend/src/main/resources/application.properties`:

```properties
# Database Configuration
spring.datasource.url=jdbc:mysql://${DB_HOST}:${DB_PORT}/${DB_NAME}
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}

# JPA Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

# JWT Configuration
app.jwt.secret=${JWT_SECRET}
app.jwt.expiration=${JWT_EXPIRATION}
```

## 🏗️ Development

### Backend Development

1. **Create new entity**
   ```bash
   cd backend/src/main/java/com/gaming/tournament/entity/
   # Create new entity class
   ```

2. **Create repository**
   ```bash
   cd backend/src/main/java/com/gaming/tournament/repository/
   # Create repository interface extending JpaRepository
   ```

3. **Create service**
   ```bash
   cd backend/src/main/java/com/gaming/tournament/service/
   # Create service interface and implementation
   ```

4. **Create controller**
   ```bash
   cd backend/src/main/java/com/gaming/tournament/controller/
   # Create REST controller with endpoints
   ```

### Frontend Development

1. **Create new component**
   ```bash
   cd frontend/src/components/
   # Create functional component with TypeScript
   ```

2. **Create new page**
   ```bash
   cd frontend/src/pages/
   # Create page component with routing
   ```

3. **Create API service**
   ```bash
   cd frontend/src/services/
   # Create service for API communication
   ```

## 🧪 Testing

### Backend Testing
```bash
cd backend
./mvnw test
```

### Frontend Testing
```bash
cd frontend
npm test
npm run test:e2e
```

## 📦 Deployment

### Docker Deployment
```bash
cd docker
docker-compose up --build -d
```

### AWS EC2 Deployment
1. Build the application
2. Deploy to EC2 instance
3. Configure security groups
4. Set up load balancer (optional)

### CI/CD Pipeline
The GitHub Actions workflow automatically:
- Builds the application on push/PR
- Runs tests
- Creates Docker images
- Deploys to AWS EC2

## 🔒 Security

- JWT-based authentication
- Password encryption using BCrypt
- Role-based access control (RBAC)
- Input validation and sanitization
- SQL injection prevention via JPA
- XSS protection headers
- CORS configuration

## 📊 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Token refresh

### User Endpoints
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/{id}` - Get user by ID

### Tournament Endpoints
- `GET /api/tournaments` - Get all tournaments
- `POST /api/tournaments` - Create tournament
- `GET /api/tournaments/{id}` - Get tournament details
- `POST /api/tournaments/{id}/join` - Join tournament
- `POST /api/tournaments/{id}/leave` - Leave tournament

### Match Endpoints
- `GET /api/matches/tournament/{id}` - Get tournament matches
- `PUT /api/matches/{id}/score` - Update match score
- `GET /api/matches/{id}` - Get match details

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support, please contact the development team or create an issue in the repository.

## 🔄 Version History

- **v1.0.0** - Initial release with core tournament functionality
- **v1.1.0** - Added real-time notifications
- **v1.2.0** - Enhanced admin dashboard
- **v2.0.0** - Complete UI/UX overhaul

## 📧 Contact

- **Development Team**: dev@gaming-tournament.com
- **Project Manager**: pm@gaming-tournament.com
- **Documentation**: docs@gaming-tournament.com
