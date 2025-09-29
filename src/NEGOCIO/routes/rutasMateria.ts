import { Router, Request, Response } from 'express';
import { MateriaPresentacion } from '../../PRESENTACION/MateriaPresentacion';
import { MateriaDatoMongoDB } from '../../DATOS/infrastructure/MateriaDatoMongoDB';

export class RutasMateria {
    private router: Router;
    private materiaPresentacion: MateriaPresentacion;

    constructor() {
        this.router = Router();
        const materiaDato = new MateriaDatoMongoDB();
        this.materiaPresentacion = new MateriaPresentacion(materiaDato);
        this.configurarRutas();
    }

    private configurarRutas(): void {
        // GET /api/materias - Obtener todas las materias
        this.router.get('/', this.obtenerMaterias.bind(this));
        
        // GET /api/materias/:id - Obtener materia por ID
        this.router.get('/:id', this.obtenerMateriaPorId.bind(this));
        
        // POST /api/materias - Crear nueva materia
        this.router.post('/', this.crearMateria.bind(this));
        
        // PUT /api/materias/:id - Actualizar materia
        this.router.put('/:id', this.actualizarMateria.bind(this));
        
        // DELETE /api/materias/:id - Eliminar materia
        this.router.delete('/:id', this.eliminarMateria.bind(this));
    }

    private async obtenerMaterias(req: Request, res: Response): Promise<void> {
        try {
            const materias = await this.materiaPresentacion.obtenerMaterias();
            res.status(200).json({
                success: true,
                data: materias,
                message: 'Materias obtenidas exitosamente'
            });
        } catch (error) {
            console.error('Error al obtener materias:', error);
            res.status(500).json({
                success: false,
                message: 'Error interno del servidor',
                error: error instanceof Error ? error.message : 'Error desconocido'
            });
        }
    }

    private async obtenerMateriaPorId(req: Request, res: Response): Promise<void> {
        try {
            const id = req.params.id;
            
            const materia = await this.materiaPresentacion.obtenerMateriaPorId(id);
            
            if (!materia) {
                res.status(404).json({
                    success: false,
                    message: 'Materia no encontrada'
                });
                return;
            }

            res.status(200).json({
                success: true,
                data: materia,
                message: 'Materia encontrada exitosamente'
            });
        } catch (error) {
            console.error('Error al obtener materia:', error);
            res.status(500).json({
                success: false,
                message: 'Error interno del servidor',
                error: error instanceof Error ? error.message : 'Error desconocido'
            });
        }
    }

    private async crearMateria(req: Request, res: Response): Promise<void> {
        try {
            const { nombre } = req.body;

            // Validaciones
            if (!nombre || typeof nombre !== 'string' || nombre.trim().length === 0) {
                res.status(400).json({
                    success: false,
                    message: 'El nombre de la materia es requerido'
                });
                return;
            }

            if (nombre.trim().length < 2) {
                res.status(400).json({
                    success: false,
                    message: 'El nombre de la materia debe tener al menos 2 caracteres'
                });
                return;
            }

            const nuevaMateria = await this.materiaPresentacion.crearMateria(nombre.trim());

            res.status(201).json({
                success: true,
                data: nuevaMateria,
                message: 'Materia creada exitosamente'
            });
        } catch (error) {
            console.error('Error al crear materia:', error);
            res.status(500).json({
                success: false,
                message: 'Error interno del servidor',
                error: error instanceof Error ? error.message : 'Error desconocido'
            });
        }
    }

    private async actualizarMateria(req: Request, res: Response): Promise<void> {
        try {
            const id = req.params.id;
            const { nombre } = req.body;

            if (!nombre || typeof nombre !== 'string' || nombre.trim().length === 0) {
                res.status(400).json({
                    success: false,
                    message: 'El nombre de la materia es requerido'
                });
                return;
            }

            const materiaActualizada = await this.materiaPresentacion.actualizarMateria(id, nombre.trim());

            if (!materiaActualizada) {
                res.status(404).json({
                    success: false,
                    message: 'Materia no encontrada'
                });
                return;
            }

            res.status(200).json({
                success: true,
                data: materiaActualizada,
                message: 'Materia actualizada exitosamente'
            });
        } catch (error) {
            console.error('Error al actualizar materia:', error);
            res.status(500).json({
                success: false,
                message: 'Error interno del servidor',
                error: error instanceof Error ? error.message : 'Error desconocido'
            });
        }
    }

    private async eliminarMateria(req: Request, res: Response): Promise<void> {
        try {
            const id = req.params.id;

            const eliminada = await this.materiaPresentacion.eliminarMateria(id);

            if (!eliminada) {
                res.status(404).json({
                    success: false,
                    message: 'Materia no encontrada'
                });
                return;
            }

            res.status(200).json({
                success: true,
                message: 'Materia eliminada exitosamente'
            });
        } catch (error) {
            console.error('Error al eliminar materia:', error);
            res.status(500).json({
                success: false,
                message: 'Error interno del servidor',
                error: error instanceof Error ? error.message : 'Error desconocido'
            });
        }
    }

    public getRutas(): Router {
        return this.router;
    }
}
