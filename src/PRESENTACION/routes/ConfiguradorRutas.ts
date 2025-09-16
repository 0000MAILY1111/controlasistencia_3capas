import { Router, Application } from 'express';
import { ConfiguradorDependencias } from '../../config/ConfiguradorDependencias';
import { RutasAPI } from './api/RutasAPI';
import { RutasViews } from './views/RutasViews';
import path from 'path';

export class ConfiguradorRutas {
    private dependencias: ConfiguradorDependencias;

    constructor(dependencias: ConfiguradorDependencias) {
        this.dependencias = dependencias;
    }

    public configurar(app: Application): void {
        // RUTAS API - CAPA DE PRESENTACIÓN (JSON)
        const rutasAPI = new RutasAPI(this.dependencias);
        app.use('/api/v1', rutasAPI.obtenerRouter());

        // RUTAS VIEWS - CAPA DE PRESENTACIÓN (HTML)
        const rutasViews = new RutasViews();
        app.use('/', rutasViews.obtenerRouter());

        // Ruta por defecto
        app.get('/', (req, res) => {
            res.sendFile(path.join(__dirname, '../views/index.html'));
        });

        console.log('📋 Rutas configuradas:');
        console.log('   📡 /api/v1/* - APIs REST');
        console.log('   🌐 /* - Vistas HTML');
    }
}
