import dotenv from 'dotenv';
import { connectDB } from './config/database/db';

dotenv.config();

async function iniciarAplicacion() {
    // Conectar base de datos
    const pool = await connectDB();
    
    // Resto de tu aplicación
    console.log('Sistema iniciado correctamente');
}

iniciarAplicacion();