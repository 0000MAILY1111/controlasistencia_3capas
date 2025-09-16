import dotenv from 'dotenv';
import { connectDB } from './config/database/db';

dotenv.config();

async function iniciarAplicacion(): Promise<void> {
    try {
        console.log('Iniciando Sistema de Asistencia QR...');
        await connectDB();
        
        console.log('Sistema iniciado correctamente');
    } catch (error) {
        console.error('Error fatal:', error);
        process.exit(1);
    }
}

iniciarAplicacion();