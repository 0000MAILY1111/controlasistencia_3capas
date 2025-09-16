import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import path from 'path';

export class ServidorAplicacion {
    private app: express.Application;
    private puerto: number;

    constructor() {
        this.cargarConfiguracion();
        this.app = express();
        this.puerto = parseInt(process.env.PORT || '4000', 10);
    }

    private cargarConfiguracion(): void {
        dotenv.config();
        console.log('✅ Variables de entorno cargadas');
    }

    public async iniciar(): Promise<void> {
        try {
            this.configurarMiddleware();
            this.configurarRutas();
            this.iniciarServidor();
        } catch (error) {
            console.error(' Error al iniciar servidor:', error);
            throw error;
        }
    }

    private configurarMiddleware(): void {
        // CORS
        this.app.use(cors({
            origin: process.env.NODE_ENV === 'production' 
                ? process.env.ALLOWED_ORIGINS?.split(',') 
                : ['http://localhost:3000', 'http://localhost:4000'],
            methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
            credentials: true
        }));
        
        // Parsers
        this.app.use(express.json({ limit: '10mb' }));
        this.app.use(express.urlencoded({ extended: true, limit: '10mb' }));
        
        // Archivos estáticos
        this.app.use('/recursos', express.static(
            path.join(__dirname, '../presentacion/resources')
        ));
        
        // Logging middleware
        this.app.use((req, res, next) => {
            const timestamp = new Date().toISOString();
            console.log(`${timestamp} - ${req.method} ${req.originalUrl}`);
            next();
        });

        console.log('✅ Middleware configurado');
    }

    private configurarRutas(): void {
        // Ruta de salud del sistema
        this.app.get('/health', (req, res) => {
            res.json({
                estado: 'activo',
                timestamp: new Date().toISOString(),
                version: '1.0.0',
                arquitectura: '3-capas',
                baseDatos: 'PostgreSQL'
            });
        });

        // Rutas principales temporales (hasta implementar ConfiguradorRutas)
        this.app.get('/', (req, res) => {
            res.json({
                mensaje: '🎓 Sistema de Asistencia QR',
                version: '1.0.0',
                arquitectura: 'Tres Capas',
                endpoints: {
                    salud: '/health',
                    api: '/api/v1',
                    recursos: '/recursos'
                },
                timestamp: new Date().toISOString()
            });
        });

        // Rutas de vistas básicas
        this.app.get('/materias', (req, res) => {
            res.send(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>Materias - Sistema Asistencia QR</title>
                    <meta charset="utf-8">
                </head>
                <body>
                    <h1>🎓 Gestión de Materias</h1>
                    <p>Módulo en construcción - Arquitectura 3 Capas</p>
                    <a href="/">← Volver al inicio</a>
                </body>
                </html>
            `);
        });

        this.app.get('/asistencia', (req, res) => {
            res.send(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>Asistencia - Sistema Asistencia QR</title>
                    <meta charset="utf-8">
                </head>
                <body>
                    <h1>📱 Control de Asistencia QR</h1>
                    <p>Módulo en construcción - Arquitectura 3 Capas</p>
                    <a href="/">← Volver al inicio</a>
                </body>
                </html>
            `);
        });

        // Middleware para rutas no encontradas
        this.app.use('*', (req, res) => {
            res.status(404).json({
                error: 'Ruta no encontrada',
                mensaje: `La ruta ${req.method} ${req.originalUrl} no existe`,
                rutasDisponibles: [
                    'GET /',
                    'GET /health',
                    'GET /materias',
                    'GET /asistencia'
                ]
            });
        });

        console.log('✅ Rutas básicas configuradas');
    }

    private iniciarServidor(): void {
        this.app.listen(this.puerto, () => {
            console.log('🚀 ================================');
            console.log('🎓 Sistema de Asistencia QR');
            console.log(`🌐 URL: http://localhost:${this.puerto}`);
            console.log(`🏗️  Arquitectura: 3 Capas`);
            console.log(`🗄️  Base de Datos: PostgreSQL`);
            console.log(`📊 Estado: Funcionando`);
            console.log('🚀 ================================');
        });
    }

    public obtenerApp(): express.Application {
        return this.app;
    }
}



