import dotenv from 'dotenv';
import { connectDB } from './config/database/db';
import express from 'express';
import cors from 'cors';

dotenv.config();

async function iniciarAplicacion(): Promise<void> {
    try {
        console.log('Iniciando Sistema de Asistencia QR...');
        
        await connectDB();
        
        const app = express();
        const PORT = process.env.PORT || 4000;
        
        // Middleware
        app.use(cors());
        app.use(express.json());
        app.use(express.urlencoded({ extended: true }));
        
        // Rutas básicas
        app.get('/', (req, res) => {
            res.json({
                mensaje: 'Sistema de Asistencia QR funcionando',
                arquitectura: '3 capas',
                baseDatos: 'PostgreSQL conectado',
                timestamp: new Date().toISOString()
            });
        });
        
        app.get('/health', (req, res) => {
            res.json({ 
                status: 'OK',
                database: 'Connected',
                timestamp: new Date().toISOString()
            });
        });
        
        // Iniciar servidor
        app.listen(PORT, () => {
            console.log(`Servidor HTTP ejecutándose en puerto ${PORT}`);
            console.log(`URL: http://localhost:${PORT}`);
            console.log('Sistema completo iniciado correctamente');
        });
        
    } catch (error) {
        console.error('Error fatal:', error);
        process.exit(1);
    }
}

iniciarAplicacion();