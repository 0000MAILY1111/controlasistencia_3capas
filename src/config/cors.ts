import { CorsOptions } from "cors";

export const corsConfig: CorsOptions = {
    origin: function (origin, callback) {
        // Lista de orígenes permitidos
        const whitelist = [
            process.env.FRONTEND_URL,
            'http://localhost:3000',
            'http://localhost:4000',
            'http://127.0.0.1:3000',
            'http://127.0.0.1:4000'
        ];
        
        // En desarrollo, permitir requests sin origin (como Postman, aplicaciones móviles, etc.)
        if (process.argv[2] === '--api' || process.env.NODE_ENV === 'development') {
            whitelist.push(undefined);
        }
        
        // Verificar si el origin está en la whitelist
        if (!origin || whitelist.includes(origin)) {
            callback(null, true);
        } else {
            console.log('CORS Error - Origin no permitido:', origin);
            callback(new Error('Error de CORS: Origen no permitido'));
        }
    },
    credentials: true, // Permitir cookies y credenciales
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}