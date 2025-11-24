
import { connectDB } from './config/database/db';


async function iniciarAplicacion() {
    const pool = await connectDB();
    console.log('Sistema iniciado correctamente');
}

iniciarAplicacion();