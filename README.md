# Gaming Tournament Portal

A full-stack gaming tournament platform built with Spring Boot and React, designed to host competitive gaming tournaments across multiple game types.

## 🚀 Features

### CI/CD Pipeline
- **GitHub Actions**: Automated testing, building, and deployment
- **Docker Integration**: Containerized deployment with multi-stage builds
- **Security Scanning**: Vulnerability scanning with Trivy
- **Code Quality**: ESLint, SonarCloud integration
- **Automated Dependencies**: Dependabot for dependency updates
- **Container Registry**: GitHub Container Registry for image storage
- **Health Checks**: Comprehensive service health monitoring

### Frontend (React + TypeScript)
- **Modern UI**: Built with React 18, TypeScript, and Tailwind CSS
- **Responsive Design**: Mobile-first approach with beautiful UI components
- **Authentication**: JWT-based authentication with role-based access control
- **Real-time Updates**: React Query for efficient data fetching and caching
- **Form Handling**: React Hook Form with Yup validation
- **Routing**: React Router for seamless navigation
- **State Management**: Zustand for lightweight state management

### Backend (Spring Boot)
- **RESTful API**: Comprehensive REST endpoints for all operations
- **Security**: JWT authentication and authorization
- **Database**: JPA/Hibernate with MySQL integration
- **Validation**: Bean validation for data integrity
- **Error Handling**: Global exception handling
- **Testing**: Unit and integration tests

### Core Features
- **User Management**: Registration, login, profile management
- **Tournament Creation**: Create and manage tournaments
- **Match Tracking**: Real-time match results and statistics
- **Leaderboard**: Global and tournament-specific rankings
- **Team Management**: Create and join teams
- **Role-based Access**: Admin, Organizer, and Player roles

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **React Query** - Data fetching and caching
- **React Hook Form** - Form management
- **Yup** - Schema validation
- **Axios** - HTTP client
- **Lucide React** - Icon library
- **React Hot Toast** - Notifications

### Backend
- **Spring Boot 3** - Java framework
- **Spring Security** - Authentication and authorization
- **Spring Data JPA** - Data access
- **MySQL** - Database
- **JWT** - Token-based authentication
- **Maven** - Build tool
- **JUnit** - Testing framework

## 📁 Project Structure

```
gaming-tournament-portal/
├── backend/                 # Spring Boot application
│   ├── src/main/java/com/gaming/tournament/
│   │   ├── controller/     # REST controllers
│   │   ├── entity/         # JPA entities
│   │   ├── repository/     # Data repositories
│   │   ├── security/       # Security configuration
│   │   ├── service/        # Business logic
│   │   └── TournamentApplication.java
├── frontend/               # React application
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── context/        # React contexts
│   │   └── main.tsx        # Application entry point
│   ├── index.html
│   └── package.json
├── package.json           # Root package.json for scripts
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Java 17 or higher
- Node.js 18 or higher
- MySQL 8.0 or higher
- Maven 3.6 or higher

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd gaming-tournament-portal
   ```

2. **Install dependencies**
   ```bash
   npm run install:all
   ```

3. **Database Setup**
   - Create a MySQL database named `tournament_db`
   - Update database configuration in `backend/src/main/resources/application.properties`

4. **Run the application**
   ```bash
   npm run dev
   ```

This will start both the backend (Spring Boot) and frontend (React) applications concurrently.

### Alternative: Run services separately

**Backend only:**
```bash
npm run dev:backend
# or
cd backend && ./mvnw spring-boot:run
```

**Frontend only:**
```bash
npm run dev:frontend
# or
cd frontend && npm run dev
```

## 📝 Available Scripts

- `npm run dev` - Start both backend and frontend
- `npm run dev:backend` - Start backend only
- `npm run dev:frontend` - Start frontend only
- `npm run build` - Build both applications
- `npm run test` - Run tests for both applications
- `npm run install:all` - Install all dependencies

## 🔐 Authentication

The application supports three user roles:
- **ADMIN**: Full access to all features
- **ORGANIZER**: Can create and manage tournaments
- **PLAYER**: Can join tournaments and participate

## 🎮 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout

### Tournaments
- `GET /api/tournaments` - Get all tournaments
- `POST /api/tournaments` - Create tournament (Admin/Organizer)
- `GET /api/tournaments/{id}` - Get tournament details
- `PUT /api/tournaments/{id}` - Update tournament (Admin/Organizer)

### Users
- `GET /api/users/{id}` - Get user profile
- `PUT /api/users/{id}` - Update user profile
- `GET /api/users/{id}/tournaments` - Get user's tournaments

### Leaderboard
- `GET /api/leaderboard` - Get global leaderboard
- `GET /api/leaderboard?period=month` - Get monthly leaderboard

## 🎨 UI Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Dark/Light Theme**: Theme switching capability
- **Real-time Notifications**: Toast notifications for user feedback
- **Loading States**: Proper loading indicators
- **Error Handling**: User-friendly error messages
- **Form Validation**: Client-side and server-side validation

## 🧪 Testing

Run tests for both applications:
```bash
# Backend tests
cd backend
mvn test

# Frontend tests
cd frontend
npm run test
```

## 🚀 CI/CD Pipeline

The project includes a comprehensive CI/CD pipeline using GitHub Actions:

### Pipeline Features:
- **Automated Testing**: Runs tests on every push and PR
- **Security Scanning**: Vulnerability scanning with Trivy
- **Code Quality**: ESLint and SonarCloud integration
- **Docker Build**: Multi-stage Docker builds for optimization
- **Automated Deployment**: Deploy to production on main branch
- **Dependency Updates**: Dependabot for automated dependency updates

### Workflows:
- **Main CI/CD** (`ci-cd.yml`): Full pipeline for main/develop branches
- **Development Build** (`dev-build.yml`): Quick validation for feature branches
- **Release** (`release.yml`): Release pipeline with versioned artifacts

### Container Images:
- `ghcr.io/bobbilisiva/gaming-tournament-portal-backend`
- `ghcr.io/bobbilisiva/gaming-tournament-portal-frontend`

For detailed CI/CD setup instructions, see [CI/CD Setup Guide](docs/CI-CD-SETUP.md).

## 🐳 Docker Deployment

### Production Deployment:
```bash
# Using GitHub Container Registry images
docker-compose -f docker-compose.ci.yml pull
docker-compose -f docker-compose.ci.yml up -d
```

### Local Development with Docker:
```bash
# Build and run locally
docker-compose -f docker-compose.prod.yml up --build -d
```

### Services:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:9090
- **Nginx Proxy**: http://localhost:80
- **MySQL**: localhost:3307
- **Redis**: localhost:6379

## 📊 Database Schema

The application uses the following main entities:
- **User**: User accounts and profiles
- **Tournament**: Tournament information
- **Match**: Individual matches within tournaments
- **Team**: Team formations
- **Leaderboard**: Rankings and statistics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support, please contact the development team or create an issue in the repository.

---

**Happy Gaming! 🎮**
