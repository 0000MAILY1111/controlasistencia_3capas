import { Pool, PoolConfig } from 'pg';

import { exit } from 'process';

export const connectDB = async (): Promise<Pool> => {
    try {
        const config: PoolConfig = {
            host: process.env.DB_HOST || 'localhost',
            port: parseInt(process.env.DB_PORT || '5432'),
            database: process.env.DB_NAME || 'sistemaasistenciaqr',
            user: process.env.DB_USER || 'postgres',
            password: process.env.DB_PASSWORD || '5432',
            max: 20,
            idleTimeoutMillis: 30000,
            connectionTimeoutMillis: 3000,
            ssl: false
        };

        const pool = new Pool(config);
        
        // Probar conexión
        const client = await pool.connect();
        const result = await client.query('SELECT NOW(), current_database()');
        client.release();
        
        const url = `${config.host}:${config.port}`;
        
        return pool;
        
    } catch (error) {
        exit(1);
    }
};