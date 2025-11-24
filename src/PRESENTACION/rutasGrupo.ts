import { Router } from 'express';
import { GrupoControladorNegocio } from '../NEGOCIO/GrupoControladorNegocio';

export class RutasGrupo {
    public router: Router;
    private grupoController: GrupoControladorNegocio;

    constructor() {
        this.router = Router();
        this.grupoController = new GrupoControladorNegocio();
        this.configurarRutas();
    }

    private configurarRutas(): void {
        this.router.get('/', this.grupoController.obtenerTodosLosGrupos);
        this.router.get('/buscar', this.grupoController.obtenerTodosLosGrupos);
        this.router.get('/:id', this.grupoController.obtenerGrupoPorId);
        this.router.post('/', this.grupoController.crearGrupo);
        this.router.put('/:id', this.grupoController.actualizarGrupo);
        this.router.delete('/:id', this.grupoController.eliminarGrupo);
    }

    public getRutas(): Router {
        return this.router;
    }
}