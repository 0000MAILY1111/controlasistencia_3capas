import { Router } from 'express';
import { ControladorAsistencia } from '../NEGOCIO/ControladorAsistencia';
import { ClaseControladorNegocio } from '../NEGOCIO/ClaseControladorNegocio';
import { RutasGrupo } from './rutasGrupo';

export class RutasAPI {
    private router: Router;
    private controladorAsistencia: ControladorAsistencia;
    private controladorClase: ClaseControladorNegocio;
    private rutasGrupo: RutasGrupo;

    constructor() {
        this.router = Router();
        this.controladorAsistencia = new ControladorAsistencia();
        this.controladorClase = new ClaseControladorNegocio();
        this.rutasGrupo = new RutasGrupo();
        this.configurarRutas();
    }

    private configurarRutas(): void {
        // Rutas de asistencia
        this.router.post('/asistencia/registrar', this.controladorAsistencia.registrarAsistencia);
        this.router.get('/asistencia/clase/:claseId', this.controladorAsistencia.obtenerAsistenciasPorClase);
        this.router.get('/asistencia/estudiante/:estudianteId', this.controladorAsistencia.obtenerAsistenciasPorEstudiante);

        this.router.get('/clases', this.controladorClase.obtenerClases);
        this.router.get('/clases/:id', this.controladorClase.obtenerClasePorId);
        this.router.post('/clases', this.controladorClase.crearClase);
        this.router.put('/clases/:id', this.controladorClase.actualizarClase);
        this.router.delete('/clases/:id', this.controladorClase.eliminarClase);
        this.router.get('/clases/materia/:materiaId', this.controladorClase.obtenerClasesPorMateria);

        this.router.use('/grupos', this.rutasGrupo.getRutas());

        this.router.use('/materias', this.rutasGrupo.getRutas()); 
    }

    public getRutas(): Router {
        return this.router;
    }
}