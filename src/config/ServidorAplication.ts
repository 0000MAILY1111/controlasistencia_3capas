import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import path from 'path';
import { ConexionBaseDatos } from '../datos/config/ConexionBaseDatos';
import { ConfiguradorRutas } from '../presentacion/routes/ConfiguradorRutas';
import { ManejadorErrores } from '../presentacion/middleware/ManejadorErrores';
import { ConfiguradorDependencias } from './ConfiguradorDependencias';
import { corsConfig } from './corsConfig';

export class ServidorAplicacion {
    private app: express.Application;
    private puerto: number;
    private configuradorDependencias: ConfiguradorDependencias;
    private conexionDB: ConexionBaseDatos;

    constructor() {
        this.cargarConfiguracion();
        this.app = express();
        this.puerto = parseInt(process.env.PORT || '4000', 10);
        this.configuradorDependencias = new ConfiguradorDependencias();
        this.conexionDB = ConexionBaseDatos.obtenerInstancia();
    }

    private cargarConfiguracion(): void {
        dotenv.config();
        console.log('✅ Variables de entorno cargadas');
    }

    public async iniciar(): Promise<void> {
        try {
            await this.inicializarBaseDatos();
            this.configurarMiddleware();
            this.configurarRutas();
            this.configurarManejadorErrores();
            this.iniciarServidor();
        } catch (error) {
            console.error('❌ Error al iniciar servidor:', error);
            process.exit(1);
        }
    }

    private async inicializarBaseDatos(): Promise<void> {
        await this.conexionDB.conectar();
        console.log('✅ Base de datos PostgreSQL conectada');
    }

    private configurarMiddleware(): void {
        // CORS
        this.app.use(cors(corsConfig));
        
        // Parsers
        this.app.use(express.json({ limit: '50mb' }));
        this.app.use(express.urlencoded({ extended: true, limit: '50mb' }));
        
        // Archivos estáticos organizados por capa
        this.app.use('/recursos', express.static(
            path.join(__dirname, '../presentacion/resources')
        ));
        
        // Middleware de logging
        this.app.use((req, res, next) => {
            const timestamp = new Date().toISOString();
            console.log(`${timestamp} - ${req.method} ${req.originalUrl}`);
            next();
        });

        console.log('✅ Middleware configurado');
    }

    private configurarRutas(): void {
        const configuradorRutas = new ConfiguradorRutas(this.configuradorDependencias);
        configuradorRutas.configurar(this.app);
        console.log('✅ Rutas configuradas según arquitectura 3 capas');
    }

    private configurarManejadorErrores(): void {
        this.app.use(ManejadorErrores.manejarRutaNoEncontrada);
        this.app.use(ManejadorErrores.manejarError);
        console.log('✅ Manejadores de error configurados');
    }

    private iniciarServidor(): void {
        this.app.listen(this.puerto, () => {
            console.log('🚀 =================================');
            console.log(`🌟 Servidor Sistema Asistencia QR`);
            console.log(`🔗 URL: http://localhost:${this.puerto}`);
            console.log(`🏗️  Arquitectura: 3 Capas`);
            console.log(`🗄️  Base de Datos: PostgreSQL`);
            console.log(`📁 Recursos: /recursos`);
            console.log('🚀 =================================');
        });
    }

    public async cerrar(): Promise<void> {
        console.log('🔄 Cerrando conexiones...');
        await this.conexionDB.cerrarConexion();
        console.log('✅ Servidor cerrado correctamente');
    }

    public obtenerApp(): express.Application {
        return this.app;
    }
}
