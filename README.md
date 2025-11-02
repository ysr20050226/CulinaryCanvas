# CulinaryCanvas API

A secure RESTful API for managing personal recipes, built with Node.js, Express, and MongoDB.

## Features
- User registration and authentication with JWT
- Create, read, update, and delete recipes
- Protected routes with proper authorization
- MVC architecture
- Centralized error handling

## Setup Instructions

### Prerequisites
- Node.js
- MongoDB account (or local MongoDB instance)

### Installation
1. Clone the repository
   ```bash
   git clone <repository-url>
   cd culinary-canvas
   npm install
   MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=5000
# Development mode (with nodemon)
npm run dev

# Production mode
npm start