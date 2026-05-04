# MongoDB Setup Guide

## Overview

This guide explains how to set up MongoDB for the Mask application, both for local development and production deployment.

## Local Development

### Option 1: MongoDB Community Server

1. **Download and Install**
   - Go to [MongoDB Download Center](https://www.mongodb.com/try/download/community)
   - Download the appropriate version for your OS
   - Follow the installation wizard

2. **Start MongoDB Service**
   ```bash
   # Windows
   net start MongoDB

   # macOS/Linux
   sudo systemctl start mongod
   # or
   brew services start mongodb-community
   ```

3. **Verify Installation**
   ```bash
   mongosh
   ```

4. **Create Database**
   ```bash
   use mask
   ```

### Option 2: Docker (Recommended)

1. **Run MongoDB Container**
   ```bash
   docker run -d -p 27017:27017 --name mongodb \
     -e MONGO_INITDB_DATABASE=mask \
     mongo:latest
   ```

2. **Connect to MongoDB**
   ```bash
   docker exec -it mongodb mongosh
   ```

### Option 3: MongoDB Atlas (Cloud)

1. **Create Account**
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Sign up for a free account

2. **Create Cluster**
   - Click "Build a Database"
   - Select "Free" tier (M0)
   - Choose a region closest to you
   - Name your cluster (e.g., "mask-cluster")

3. **Configure Network Access**
   - Go to "Network Access" in the left sidebar
   - Click "Add IP Address"
   - Select "Allow Access from Anywhere" (for development)
   - Or add your specific IP address

4. **Create Database User**
   - Go to "Database Access" in the left sidebar
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Enter username and password
   - Select "Read and write to any database"

5. **Get Connection String**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Select Node.js version
   - Copy the connection string

6. **Update Environment Variables**
   ```bash
   MONGODB_URI=mongodb+srv://<username>:<password>@mask-cluster.xxxxx.mongodb.net/mask?retryWrites=true&w=majority
   ```

## Production Deployment

### Railway

1. **Add MongoDB Plugin**
   - Go to your Railway project
   - Click "New" > "Plugin"
   - Select "MongoDB"

2. **Get Connection String**
   - Click on the MongoDB plugin
   - Copy the connection string from the "Variables" tab

3. **Update Environment Variables**
   - Add `MONGODB_URI` to your backend service environment variables

### Render

1. **Create MongoDB Instance**
   - Go to [Render](https://render.com)
   - Click "New" > "Database"
   - Select "MongoDB"
   - Name your database
   - Create the instance

2. **Get Connection String**
   - Copy the internal database URL from the dashboard

3. **Update Environment Variables**
   - Add `MONGODB_URI` to your backend service environment variables

## Connection String Template

```
# Local
mongodb://localhost:27017/mask

# Docker
mongodb://localhost:27017/mask

# MongoDB Atlas
mongodb+srv://<username>:<password>@cluster.xxxxx.mongodb.net/mask?retryWrites=true&w=majority

# Railway
mongodb://<username>:<password>@<host>:<port>/<database>
```

## Security Best Practices

1. **Never commit credentials**
   - Use `.env` for local development
   - Use `.env.example` as a template
   - Add `.env` to `.gitignore`

2. **Use strong passwords**
   - Minimum 16 characters
   - Mix of letters, numbers, and special characters

3. **Enable IP Whitelisting (Production)**
   - Only allow connections from known IPs
   - Disable "Allow Access from Anywhere" in production

4. **Enable Authentication**
   - Always use username/password authentication
   - Never use empty passwords

5. **Enable SSL/TLS**
   - Use SSL connections in production
   - MongoDB Atlas enables this by default

## MongoDB Compass (GUI Tool)

1. **Download MongoDB Compass**
   - Go to [MongoDB Compass Download](https://www.mongodb.com/try/download/compass)
   - Install the application

2. **Connect to Database**
   - Open MongoDB Compass
   - Paste your connection string
   - Click "Connect"

3. **Explore Data**
   - View collections
   - Run queries
   - Inspect documents
   - Create indexes

## Common Commands

```bash
# Start MongoDB
mongod

# Connect to MongoDB
mongosh

# List databases
show dbs

# Switch database
use mask

# List collections
show collections

# Create index
db.users.createIndex({ alias: 1 }, { unique: true })

# Drop database
db.dropDatabase()
```

## Troubleshooting

### Connection Refused
- Check if MongoDB service is running
- Verify the port (default: 27017)
- Check firewall settings

### Authentication Failed
- Verify username and password
- Check if the user has the correct permissions
- Ensure the database name is correct

### Slow Queries
- Create indexes on frequently queried fields
- Use `explain()` to analyze query performance
- Consider sharding for large datasets

## Backup and Restore

### Backup (mongodump)
```bash
mongodump --uri="mongodb://localhost:27017/mask" --out=./backup
```

### Restore (mongorestore)
```bash
mongorestore --uri="mongodb://localhost:27017/mask" ./backup
```

## Monitoring

### MongoDB Atlas Monitoring
- Built-in metrics dashboard
- Real-time performance monitoring
- Alert system for critical issues

### Local Monitoring
```bash
# Show server status
db.serverStatus()

# Show collection stats
db.users.stats()

# Show current operations
db.currentOp()
```
