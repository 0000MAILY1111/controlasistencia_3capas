
import { connectDB } from './config/database/db';


async function iniciarAplicacion() {
    // Coneccion bD
    const pool = await connectDB();
    console.log('Sistema iniciado correctamente');
}

iniciarAplicacion();