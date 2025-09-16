import { Router } from 'express';
import { ConfiguradorDependencias } from '../../../config/ConfiguradorDependencias';
import { RutasMateriaAPI } from './RutasMateriaAPI';
import { RutasAsistenciaAPI } from './RutasAsistenciaAPI';
import { RutasDocenteAPI } from './RutasDocenteAPI';
import { RutasEstudianteAPI } from './RutasEstudianteAPI';
import { RutasClaseAPI } from './RutasClaseAPI';

export class RutasAPI {
    private router: Router;
    private dependencias: ConfiguradorDependencias;

    constructor(dependencias: ConfiguradorDependencias) {
        this.router = Router();
        this.dependencias = dependencias;
        this.configurarRutas();
    }

    private configurarRutas(): void {
        // Middleware para todas las APIs
        this.router.use((req, res, next) => {
            res.header('Content-Type', 'application/json; charset=utf-8');
            next();
        });

        // Rutas de cada módulo de negocio
        const rutasMateriaAPI = new RutasMateriaAPI(this.dependencias.controladorMateria);
        const rutasAsistenciaAPI = new RutasAsistenciaAPI(this.dependencias.controladorAsistencia);
        const rutasDocenteAPI = new RutasDocenteAPI(this.dependencias.controladorDocente);
        const rutasEstudianteAPI = new RutasEstudianteAPI(this.dependencias.controladorEstudiante);
        const rutasClaseAPI = new RutasClaseAPI(this.dependencias.controladorClase);

        // Montar rutas
        this.router.use('/materias', rutasMateriaAPI.obtenerRouter());
        this.router.use('/asistencia', rutasAsistenciaAPI.obtenerRouter());
        this.router.use('/docentes', rutasDocenteAPI.obtenerRouter());
        this.router.use('/estudiantes', rutasEstudianteAPI.obtenerRouter());
        this.router.use('/clases', rutasClaseAPI.obtenerRouter());

        // Ruta de salud del sistema
        this.router.get('/salud', (req, res) => {
            res.json({
                estado: 'activo',
                timestamp: new Date().toISOString(),
                version: '1.0.0',
                capas: ['Presentacion', 'Negocio', 'Datos']
            });
        });
    }

    public obtenerRouter(): Router {
        return this.router;
    }
}