import { ServidorAplicacion } from './config/ServidorAplicacion';

// Inicializar y ejecutar servidor
const servidor = new ServidorAplicacion();
servidor.iniciar();

// Manejo graceful de cierre de aplicación
process.on('SIGTERM', async () => {
    console.log('🔄 Cerrando servidor...');
    await servidor.cerrar();
    process.exit(0);
});

process.on('SIGINT', async () => {
    console.log('🔄 Cerrando servidor...');
    await servidor.cerrar();
    process.exit(0);
});