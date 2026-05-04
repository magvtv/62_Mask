# Redis Setup Guide

## Overview

This guide explains how to set up Redis for the Mask application, both for local development and production deployment. Redis is used for session management and caching.

## Local Development

### Option 1: Redis Community Server

1. **Download and Install**
   - Go to [Redis Download](https://redis.io/download)
   - Download the appropriate version for your OS
   - Follow the installation instructions

2. **Start Redis Server**
   ```bash
   # Windows (using WSL or Windows Subsystem for Linux)
   redis-server

   # macOS
   brew services start redis

   # Linux
   sudo systemctl start redis
   ```

3. **Test Connection**
   ```bash
   redis-cli ping
   # Should return: PONG
   ```

### Option 2: Docker (Recommended)

1. **Run Redis Container**
   ```bash
   docker run -d -p 6379:6379 --name redis redis:latest
   ```

2. **Connect to Redis**
   ```bash
   docker exec -it redis redis-cli
   ```

3. **Test Connection**
   ```bash
   redis-cli ping
   ```

### Option 3: Redis Insight (GUI Tool)

1. **Download Redis Insight**
   - Go to [Redis Insight Download](https://redis.com/redis-enterprise/redis-insight/)
   - Install the application

2. **Connect to Redis**
   - Open Redis Insight
   - Click "Connect to Redis Database"
   - Enter host: `localhost`
   - Enter port: `6379`
   - Click "Connect"

## Production Deployment

### Railway

1. **Add Redis Plugin**
   - Go to your Railway project
   - Click "New" > "Plugin"
   - Select "Redis"

2. **Get Connection String**
   - Click on the Redis plugin
   - Copy the connection string from the "Variables" tab

3. **Update Environment Variables**
   - Add `REDIS_URI` to your backend service environment variables

### Render

1. **Create Redis Instance**
   - Go to [Render](https://render.com)
   - Click "New" > "Database"
   - Select "Redis"
   - Name your database
   - Create the instance

2. **Get Connection String**
   - Copy the internal database URL from the dashboard

3. **Update Environment Variables**
   - Add `REDIS_URI` to your backend service environment variables

### Upstash (Serverless Redis)

1. **Create Account**
   - Go to [Upstash](https://upstash.com)
   - Sign up for a free account

2. **Create Redis Database**
   - Click "Create Database"
   - Select a region closest to you
   - Enable TLS for production
   - Create the database

3. **Get Connection String**
   - Copy the REST URL or Redis URL from the dashboard

4. **Update Environment Variables**
   ```bash
   REDIS_URI=redis://default:<password>@<host>:<port>
   ```

## Connection String Template

```
# Local
redis://localhost:6379

# Docker
redis://localhost:6379

# Railway
redis://default:<password>@<host>:<port>

# Render
redis://default:<password>@<host>:<port>

# Upstash
redis://default:<password>@<host>:<port>
```

## Redis Data Structure Usage

### Session Storage
```
Key: session:<sessionId>
Value: JSON object with session data
TTL: 7 days (604800 seconds)
```

### Rate Limiting
```
Key: ratelimit:<deviceFingerprint>:<endpoint>
Value: Number of requests
TTL: 1 hour (3600 seconds) for hourly limits
TTL: 1 day (86400 seconds) for daily limits
```

### Caching
```
Key: cache:<queryHash>
Value: Cached query result
TTL: 5 minutes (300 seconds)
```

## Common Commands

```bash
# Start Redis
redis-server

# Connect to Redis CLI
redis-cli

# Ping Redis
ping

# Set a key
set mykey "myvalue"

# Get a key
get mykey

# Set key with expiration
set mykey "myvalue" EX 3600

# Delete a key
del mykey

# List all keys
keys *

# Get key info
info keyspace

# Monitor commands
monitor

# Flush all data (use with caution)
flushall
```

## Security Best Practices

1. **Never commit credentials**
   - Use `.env` for local development
   - Use `.env.example` as a template
   - Add `.env` to `.gitignore`

2. **Use strong passwords**
   - Minimum 16 characters
   - Mix of letters, numbers, and special characters

3. **Enable Authentication**
   - Set a password in `redis.conf`
   - Use `requirepass` directive
   - Update connection string: `redis://:password@localhost:6379`

4. **Enable TLS/SSL**
   - Use TLS connections in production
   - Railway and Render enable this by default
   - Upstash requires TLS

5. **Network Security**
   - Bind Redis to localhost in development
   - Use firewall rules in production
   - Only allow connections from trusted IPs

## Configuration (redis.conf)

```bash
# Bind to specific IP
bind 127.0.0.1

# Set password
requirepass your-strong-password

# Set maximum memory
maxmemory 256mb

# Eviction policy
maxmemory-policy allkeys-lru

# Persistence
save 900 1
save 300 10
save 60 10000
```

## Monitoring

### Redis Insight
- Real-time metrics dashboard
- Memory usage visualization
- Command statistics
- Slow log analysis

### Command Line Monitoring
```bash
# Get server info
info

# Get memory info
info memory

# Get statistics
info stats

# Show slow log
slowlog get 10

# Monitor commands in real-time
monitor
```

## Troubleshooting

### Connection Refused
- Check if Redis service is running
- Verify the port (default: 6379)
- Check firewall settings

### Authentication Failed
- Verify password in connection string
- Check if `requirepass` is set in redis.conf

### Out of Memory
- Set `maxmemory` in redis.conf
- Configure eviction policy
- Monitor memory usage regularly

### Slow Performance
- Use Redis Insight to identify slow commands
- Optimize data structures
- Consider using Redis Cluster for large datasets

## Backup and Restore

### Backup (RDB)
```bash
# Trigger manual save
redis-cli BGSAVE

# Backup RDB file
cp /var/lib/redis/dump.rdb /backup/dump.rdb
```

### Restore (RDB)
```bash
# Stop Redis
redis-cli shutdown

# Restore RDB file
cp /backup/dump.rdb /var/lib/redis/dump.rdb

# Start Redis
redis-server
```

## Performance Optimization

1. **Use Appropriate Data Types**
   - Strings for simple key-value pairs
   - Hashes for objects
   - Lists for queues
   - Sets for unique collections
   - Sorted sets for rankings

2. **Set TTL on Keys**
   - Prevent memory bloat
   - Auto-expire session data
   - Clean up temporary data

3. **Use Pipelining**
   - Batch multiple commands
   - Reduce network round-trips
   - Improve throughput

4. **Enable Persistence**
   - Use RDB for snapshots
   - Use AOF for durability
   - Configure both for maximum safety

## Scaling

### Redis Cluster
- Use for horizontal scaling
- Automatic sharding
- High availability
- Requires minimum 3 master nodes

### Redis Sentinel
- Use for high availability
- Automatic failover
- Monitoring and alerting
- Requires minimum 3 sentinel nodes

## Useful Libraries

### Node.js (ioredis)
```javascript
const Redis = require('ioredis');
const redis = new Redis(process.env.REDIS_URI);

// Set key
await redis.set('key', 'value');

// Get key
const value = await redis.get('key');

// Set with expiration
await redis.set('key', 'value', 'EX', 3600);
```

## Cleanup

### Delete All Keys
```bash
redis-cli FLUSHALL
```

### Delete Keys by Pattern
```bash
redis-cli --scan --pattern 'session:*' | xargs redis-cli DEL
```

### Delete Expired Keys
```bash
redis-cli --scan --pattern '*' | xargs -L 1 -I {} sh -c 'redis-cli TTL {} | grep -q - && redis-cli DEL {}'
```
