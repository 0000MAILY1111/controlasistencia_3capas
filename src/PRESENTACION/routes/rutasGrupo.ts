import { Router } from 'express';
import { GrupoControladorNegocio } from '../../NEGOCIO/controllers/GrupoControladorNegocio';

export class RutasGrupo {
    public router: Router;
    private grupoController: GrupoControladorNegocio;

    constructor() {
        this.router = Router();
        this.grupoController = new GrupoControladorNegocio();
        this.configurarRutas();
    }

    private configurarRutas(): void {
        // GET /api/grupos - Obtener todos los grupos
        this.router.get('/', this.grupoController.obtenerTodosLosGrupos);

        // GET /api/grupos/buscar?nombre=término - Buscar grupos por nombre
        this.router.get('/buscar', this.grupoController.buscarGrupos);

        // GET /api/grupos/:id - Obtener grupo por ID
        this.router.get('/:id', this.grupoController.obtenerGrupoPorId);

        // POST /api/grupos - Crear nuevo grupo
        this.router.post('/', this.grupoController.crearGrupo);

        // PUT /api/grupos/:id - Actualizar grupo
        this.router.put('/:id', this.grupoController.actualizarGrupo);

        // DELETE /api/grupos/:id - Eliminar grupo
        this.router.delete('/:id', this.grupoController.eliminarGrupo);
    }

    public getRutas(): Router {
        return this.router;
    }
}