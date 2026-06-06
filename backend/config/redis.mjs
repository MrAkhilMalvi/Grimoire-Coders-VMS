// redisClient.js
import { createClient } from 'redis';
import config from 'config';
// import dotenv from "dotenv";
// dotenv.config();

const redisClient = createClient({
  socket: {
    // host: process.env.REDIS_HOST,
    // port: process.env.REDIS_PORT,
    host: "192.168.0.65",//config.get('App.redis.host'),
    port: "6379"//config.get('App.redis.port'),
  },
});

redisClient.on('connect', () => {
  console.log('✅ Redis connected');
});

redisClient.on('error', (err) => {
  console.error('❌ Redis connection error:', err);
});

// Connect once, on first import
redisClient.connect().catch((err) => {
  console.error('❌ Failed to connect to Redis:', err);
});

export default redisClient;

