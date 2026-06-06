
// const Promise = require('bluebird');
const config = require('config');
const pg = require('pg');
const dbError = require('./dbError');
require("dotenv").config();

// ============================================
// Get Database Configuration
// ============================================
let dbHost = null;
let dbPort = null;
let dbUser = null;
let dbPassword = null;
let dbName = null;
let isConfigured = false;

try {
  // Try to get from config (works for both dev and prod via custom-environment-variables.json)
  dbHost = process.env.DB_HOST;//config.get('App.db.host');
  dbPort = process.env.DB_PORT;//parseInt(config.get('App.db.port'), 10);
  dbUser = process.env.DB_USER;//config.get('App.db.user');
  dbPassword = process.env.DB_PASSWORD; //config.get('App.db.password');
  dbName = process.env.DB_NAME; //config.get('App.db.name');
  
  if (dbHost && !isNaN(dbPort) && dbPort > 0 && dbUser && dbPassword && dbName) {
    isConfigured = true;
  }
} catch (err) {
  // Config not available, try environment variables directly
  dbHost = process.env.DB_HOST;
  dbPort = parseInt(process.env.DB_PORT, 10);
  dbUser = process.env.DB_USER;
  dbPassword = process.env.DB_PASSWORD;
  dbName = process.env.DB_NAME;
  
  if (dbHost && !isNaN(dbPort) && dbPort > 0 && dbUser && dbPassword && dbName) {
    isConfigured = true;
  }
}

// ============================================
// Validate Configuration
// ============================================
console.log('==========================================');
console.log('Database Configuration Summary');
console.log('==========================================');
console.log(`DB_HOST: ${dbHost || 'NOT SET'}`);
console.log(`DB_PORT: ${dbPort || 'NOT SET'}`);
console.log(`DB_USER: ${dbUser || 'NOT SET'}`);
console.log(`DB_PASSWORD: ${dbPassword ? '***MASKED***' : 'NOT SET'}`);
console.log(`DB_NAME: ${dbName || 'NOT SET'}`);
console.log(`Configuration Status: ${isConfigured ? 'VALID' : 'INVALID'}`);
console.log('==========================================');

if (!isConfigured) {
  console.error('==========================================');
  console.error('Database Configuration Error');
  console.error('==========================================');
  console.error('Missing or invalid database configuration:');
  console.error(`  - DB_HOST: ${dbHost || 'NOT SET'}`);
  console.error(`  - DB_PORT: ${dbPort || 'NOT SET'}`);
  console.error(`  - DB_USER: ${dbUser || 'NOT SET'}`);
  console.error(`  - DB_PASSWORD: ${dbPassword ? '***MASKED***' : 'NOT SET'}`);
  console.error(`  - DB_NAME: ${dbName || 'NOT SET'}`);
  console.error('==========================================');
  console.error('Please ensure all database environment variables are set:');
  console.error('  - DB_HOST');
  console.error('  - DB_PORT');
  console.error('  - DB_USER');
  console.error('  - DB_PASSWORD');
  console.error('  - DB_NAME');
  console.error('or configured in config/custom-environment-variables.json');
  console.error('==========================================');
  process.exit(1);
}

// ============================================
// Create Database Pool (only after validation)
// ============================================
const pool = new pg.Pool({
    host: dbHost,
    port: dbPort,
    user: dbUser,
    password: dbPassword,
    database: dbName,
    max: 100,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 1000 * 120
});

pg.types.setTypeParser(20, value => parseInt(value, 10));

// ============================================
// Database Connection State Tracking
// ============================================
let isConnecting = false;
let isConnected = false;
let connectionStartTime = null;
let firstConnectionAttemptTime = null;
let lastConnectionAttemptTime = null;
let lastErrorTime = null;
let lastError = null;
let reconnectAttempts = 0;
let totalRetryCount = 0;

// ============================================
// Pool Event Handlers for Connection Tracking
// ============================================
pool.on('connect', (client) => {
    isConnected = true;
    isConnecting = false;
    reconnectAttempts = 0;
    const connectTime = connectionStartTime ? Date.now() - connectionStartTime : 0;
    const connectTimestamp = new Date().toISOString();
    const timeSinceFirstAttempt = firstConnectionAttemptTime ? Date.now() - firstConnectionAttemptTime : 0;
    
    console.log('==========================================');
    console.log('Database: Client Connected');
    console.log('==========================================');
    console.log(`Timestamp: ${connectTimestamp}`);
    console.log(`Host: ${dbHost}:${dbPort}`);
    console.log(`Database: ${dbName}`);
    console.log(`User: ${dbUser}`);
    if (connectTime > 0) {
        console.log(`Connection Time (this attempt): ${connectTime}ms (${(connectTime / 1000).toFixed(2)}s)`);
    }
    if (firstConnectionAttemptTime) {
        console.log(`Total Time Since First Attempt: ${timeSinceFirstAttempt}ms (${(timeSinceFirstAttempt / 1000).toFixed(2)}s)`);
    }
    console.log(`Total Retry Count: ${totalRetryCount}`);
    console.log('==========================================');
});

pool.on('error', (err) => {
    isConnected = false;
    lastError = {
        code: err.code,
        message: err.message,
        name: err.name,
        severity: err.severity
    };
    lastErrorTime = Date.now();
    const errorTime = connectionStartTime ? Date.now() - connectionStartTime : 0;
    const errorTimestamp = new Date().toISOString();
    const timeSinceFirstAttempt = firstConnectionAttemptTime ? Date.now() - firstConnectionAttemptTime : 0;
    
    console.error('==========================================');
    console.error('Database: Pool Error');
    console.error('==========================================');
    console.error(`Timestamp: ${errorTimestamp}`);
    console.error(`Error Type: ${err.constructor.name}`);
    console.error(`Error Message: ${err.message}`);
    if (err.code) {
        console.error(`Error Code: ${err.code}`);
    }
    if (err.severity) {
        console.error(`Severity: ${err.severity}`);
    }
    console.error(`Host: ${dbHost}:${dbPort}`);
    console.error(`Database: ${dbName}`);
    console.error(`User: ${dbUser}`);
    console.error(`Reconnect Attempts: ${reconnectAttempts}`);
    console.error(`Total Retry Count: ${totalRetryCount}`);
    if (errorTime > 0) {
        console.error(`Time Elapsed Since Connection Start: ${errorTime}ms (${(errorTime / 1000).toFixed(2)}s)`);
    }
    if (firstConnectionAttemptTime) {
        console.error(`Total Time Since First Attempt: ${timeSinceFirstAttempt}ms (${(timeSinceFirstAttempt / 1000).toFixed(2)}s)`);
    }
    console.error('==========================================');
});

pool.on('acquire', (client) => {
    // Client acquired from pool - connection is active
    isConnected = true;
});

pool.on('remove', (client) => {
    // Client removed from pool - may indicate connection issues
    // Don't set isConnected to false here as pool may still have other connections
});

// ============================================
// Database Connection Status
// ============================================
const getConnectionStatus = () => {
    const poolConfig = pool.options || {};
    return {
        connected: isConnected || pool.totalCount > 0 || pool.idleCount > 0 || pool.waitingCount > 0,
        connecting: isConnecting,
        configured: isConfigured,
        host: poolConfig.host || dbHost,
        port: poolConfig.port || dbPort,
        database: poolConfig.database || dbName,
        user: poolConfig.user || dbUser,
        reconnectAttempts: reconnectAttempts,
        totalRetryCount: totalRetryCount,
        connectionStartTime: connectionStartTime ? new Date(connectionStartTime).toISOString() : null,
        lastConnectionAttemptTime: lastConnectionAttemptTime ? new Date(lastConnectionAttemptTime).toISOString() : null,
        lastErrorTime: lastErrorTime ? new Date(lastErrorTime).toISOString() : null,
        lastError: lastError,
        firstConnectionAttemptTime: firstConnectionAttemptTime ? new Date(firstConnectionAttemptTime).toISOString() : null,
        timeSinceFirstAttempt: firstConnectionAttemptTime ? Date.now() - firstConnectionAttemptTime : null,
        pool: {
            totalCount: pool.totalCount,
            idleCount: pool.idleCount,
            waitingCount: pool.waitingCount
        }
    };
};

// ============================================
// Database Health Check
// ============================================
const healthCheck = async () => {
    let client;
    try {
        if (!firstConnectionAttemptTime) {
            firstConnectionAttemptTime = Date.now();
        }
        lastConnectionAttemptTime = Date.now();
        isConnecting = true;
        
        client = await pool.connect();
        const result = await client.query('SELECT 1 as health_check');
        
        isConnected = true;
        isConnecting = false;
        
        if (result && result.rows && result.rows.length > 0) {
            return {
                status: 'healthy',
                connected: true,
                host: dbHost,
                port: dbPort,
                database: dbName,
                user: dbUser,
                ping: 'OK'
            };
        } else {
            isConnected = false;
            return {
                status: 'unhealthy',
                connected: false,
                host: dbHost,
                port: dbPort,
                database: dbName,
                user: dbUser,
                error: 'Health check query returned no results'
            };
        }
    } catch (err) {
        isConnected = false;
        isConnecting = false;
        lastError = {
            code: err.code,
            message: err.message,
            name: err.name,
            severity: err.severity
        };
        lastErrorTime = Date.now();
        totalRetryCount++;
        reconnectAttempts++;
        
        return {
            status: 'unhealthy',
            connected: false,
            host: dbHost,
            port: dbPort,
            database: dbName,
            user: dbUser,
            error: err
        };
    } finally {
        if (client) {
            try {
                client.release();
            } catch (releaseErr) {
                console.error("❌ Failed to release Postgres client during health check:", releaseErr);
            }
        }
    }
};

// ============================================
// Wait for Database Connection
// ============================================
const waitForConnection = async (maxWaitTime = 30000) => {
    if (!firstConnectionAttemptTime) {
        firstConnectionAttemptTime = Date.now();
    }
    connectionStartTime = Date.now();
    lastConnectionAttemptTime = Date.now();
    const startTime = Date.now();
    const checkInterval = 1000; // Check every 1 second
    
    while (Date.now() - startTime < maxWaitTime) {
        try {
            const health = await healthCheck();
            if (health.connected) {
                isConnected = true;
                isConnecting = false;
                return true;
            }
        } catch (err) {
            // Continue waiting
            totalRetryCount++;
            reconnectAttempts++;
        }
        
        await new Promise(resolve => setTimeout(resolve, checkInterval));
    }
    
    // Log database connection pool status before timeout
    const status = getConnectionStatus();
    const elapsedTime = Date.now() - startTime;
    console.error('==========================================');
    console.error('Database Connection Timeout - Pool Status');
    console.error('==========================================');
    console.error(`Timeout after: ${elapsedTime}ms (${(elapsedTime / 1000).toFixed(2)}s)`);
    console.error(`Max Wait Time: ${maxWaitTime}ms (${(maxWaitTime / 1000).toFixed(2)}s)`);
    console.error('Connection Status:', {
        connected: status.connected,
        connecting: status.connecting,
        configured: status.configured,
        host: status.host,
        port: status.port,
        database: status.database,
        user: status.user
    });
    console.error('Pool Status:', {
        totalCount: status.pool?.totalCount || pool.totalCount,
        idleCount: status.pool?.idleCount || pool.idleCount,
        waitingCount: status.pool?.waitingCount || pool.waitingCount
    });
    console.error('Retry Information:', {
        reconnectAttempts: status.reconnectAttempts,
        totalRetryCount: status.totalRetryCount,
        timeSinceFirstAttempt: status.timeSinceFirstAttempt ? `${status.timeSinceFirstAttempt}ms (${(status.timeSinceFirstAttempt / 1000).toFixed(2)}s)` : null
    });
    if (status.lastError) {
        console.error('Last Error:', status.lastError);
    }
    console.error('==========================================');
    
    isConnecting = false;
    throw new Error(`Database connection timeout after ${maxWaitTime}ms`);
};

module.exports = {
    query: async function (text, values = []) {
        let client;

        try {
            if (!firstConnectionAttemptTime) {
                firstConnectionAttemptTime = Date.now();
            }
            lastConnectionAttemptTime = Date.now();
            
            client = await pool.connect();
            isConnected = true;
            return await client.query(text, values);

        } catch (err) {
            isConnected = false;
            lastError = {
                code: err.code,
                message: err.message,
                name: err.name,
                severity: err.severity
            };
            lastErrorTime = Date.now();
            totalRetryCount++;
            
            // Convert PG error → unified format
            throw dbError.errorHandler(err.code, err.message, err.constraint);

        } finally {
            if (client) {
                try {
                    client.release();
                } catch (releaseErr) {
                    console.error("❌ Failed to release Postgres client:", releaseErr);
                    // Server will NOT crash
                }
            }
        }
    },
    getRowsQuery: async function (text, values = [], key = null) {
        const result = await this.query(text, values);

        if (!result.rows.length) return null;

        return key ? result.rows[0][key] : result.rows;
    },

    connection : pool,
    getConnectionStatus,
    healthCheck,
    waitForConnection
}