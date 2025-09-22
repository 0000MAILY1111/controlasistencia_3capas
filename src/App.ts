import dotenv from 'dotenv';
import { connectDB } from './config/database/db';

dotenv.config();

async function iniciarAplicacion() {
    // Coneccion bD
    const pool = await connectDB();
    console.log('Sistema iniciado correctamente');
}

iniciarAplicacion();