# StackTales API

A TypeScript Express.js API with Mongoose ORM and industry-standard architecture.

## Features

- 🚀 TypeScript with Express.js 5.x
- 🔌 MongoDB with Mongoose 8.x
- 📦 Industry-standard architecture (MVC pattern)
- 🔒 Security middleware (Helmet, CORS, Rate Limiting)
- 📝 Request validation
- 🚨 Error handling
- 📊 Logging
- 🔧 Environment configuration
- 🔄 Hot reload with ts-node-dev

## Project Structure

```
src/
├── config/          # Configuration files
├── controllers/     # Route controllers
├── middleware/      # Custom middleware
├── models/          # Mongoose models
├── routes/          # Route definitions
├── utils/           # Utility functions
└── index.ts         # Application entry point
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB
- npm or yarn

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   - Copy `.env.development` for development
   - Copy `.env.production` for production
   - Update the values as needed

3. Start MongoDB service

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

## API Endpoints

- `GET /api/health` - Health check
- `GET /api/users` - Get all users
- `POST /api/users/register` - User registration
- `POST /api/users/login` - User login
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## Environment Variables

- `NODE_ENV` - Environment (development/production)
- `PORT` - Server port
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - JWT secret key
- `CORS_ORIGIN` - Allowed CORS origin
- `RATE_LIMIT_MAX_REQUESTS` - Rate limiting configuration

## Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run clean` - Clean build directory

## Latest Versions Used

- Express.js: 5.1.0
- Mongoose: 8.18.0
- TypeScript: 5.9.2
- Node.js types: 24.3.0
