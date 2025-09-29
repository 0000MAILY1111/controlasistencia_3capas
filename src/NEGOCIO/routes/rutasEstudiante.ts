import { Router, Request, Response } from 'express';
import { EstudiantePresentacion } from '../../PRESENTACION/EstudiantePresentacion';
import { EstudianteDatoMongoDB } from '../../DATOS/infrastructure/EstudianteDatoMongoDB';

export class RutasEstudiante {
    private router: Router;
    private estudiantePresentacion: EstudiantePresentacion;

    constructor() {
        this.router = Router();
        const estudianteDato = new EstudianteDatoMongoDB();
        this.estudiantePresentacion = new EstudiantePresentacion(estudianteDato);
        this.configurarRutas();
    }

    private configurarRutas(): void {
        // GET /api/estudiantes - Obtener todos los estudiantes
        this.router.get('/', this.obtenerEstudiantes.bind(this));
        
        // GET /api/estudiantes/:registro - Obtener estudiante por registro
        this.router.get('/:registro', this.obtenerEstudiantePorRegistro.bind(this));
        
        // POST /api/estudiantes - Crear nuevo estudiante
        this.router.post('/', this.crearEstudiante.bind(this));
        
        // PUT /api/estudiantes/:registro - Actualizar estudiante
        this.router.put('/:registro', this.actualizarEstudiante.bind(this));
        
        // DELETE /api/estudiantes/:registro - Eliminar estudiante
        this.router.delete('/:registro', this.eliminarEstudiante.bind(this));
    }

    private async obtenerEstudiantes(req: Request, res: Response): Promise<void> {
        try {
            const estudiantes = await this.estudiantePresentacion.obtenerEstudiantes();
            res.status(200).json({
                success: true,
                data: estudiantes,
                message: 'Estudiantes obtenidos exitosamente'
            });
        } catch (error) {
            console.error('Error al obtener estudiantes:', error);
            res.status(500).json({
                success: false,
                message: 'Error interno del servidor',
                error: error instanceof Error ? error.message : 'Error desconocido'
            });
        }
    }

    private async obtenerEstudiantePorRegistro(req: Request, res: Response): Promise<void> {
        try {
            const registro = parseInt(req.params.registro);
            
            if (isNaN(registro)) {
                res.status(400).json({
                    success: false,
                    message: 'El registro debe ser un número válido'
                });
                return;
            }

            const estudiante = await this.estudiantePresentacion.obtenerEstudiantePorRegistro(registro);
            
            if (!estudiante) {
                res.status(404).json({
                    success: false,
                    message: 'Estudiante no encontrado'
                });
                return;
            }

            res.status(200).json({
                success: true,
                data: estudiante,
                message: 'Estudiante encontrado exitosamente'
            });
        } catch (error) {
            console.error('Error al obtener estudiante:', error);
            res.status(500).json({
                success: false,
                message: 'Error interno del servidor',
                error: error instanceof Error ? error.message : 'Error desconocido'
            });
        }
    }

    private async crearEstudiante(req: Request, res: Response): Promise<void> {
        try {
            const { registro, apellido_paterno, apellido_materno, nombre, email, telefono, grupo } = req.body;

            // Validaciones
            if (!registro || !apellido_paterno || !apellido_materno || !nombre) {
                res.status(400).json({
                    success: false,
                    message: 'Todos los campos son requeridos: registro, apellido_paterno, apellido_materno, nombre'
                });
                return;
            }

            if (typeof registro !== 'number' || registro <= 0) {
                res.status(400).json({
                    success: false,
                    message: 'El registro debe ser un número positivo'
                });
                return;
            }

            const nuevoEstudiante = await this.estudiantePresentacion.crearEstudiante(
                registro,
                apellido_paterno.trim(),
                apellido_materno.trim(),
                nombre.trim(),
                email?.trim(),
                telefono?.trim(),
                grupo
            );

            res.status(201).json({
                success: true,
                data: nuevoEstudiante,
                message: 'Estudiante creado exitosamente'
            });
        } catch (error) {
            console.error('Error al crear estudiante:', error);
            
            if (error instanceof Error && error.message.includes('Ya existe un estudiante')) {
                res.status(409).json({
                    success: false,
                    message: error.message
                });
                return;
            }

            res.status(500).json({
                success: false,
                message: 'Error interno del servidor',
                error: error instanceof Error ? error.message : 'Error desconocido'
            });
        }
    }

    private async actualizarEstudiante(req: Request, res: Response): Promise<void> {
        try {
            const registro = parseInt(req.params.registro);
            const { apellido_paterno, apellido_materno, nombre } = req.body;

            if (isNaN(registro)) {
                res.status(400).json({
                    success: false,
                    message: 'El registro debe ser un número válido'
                });
                return;
            }

            if (!apellido_paterno || !apellido_materno || !nombre) {
                res.status(400).json({
                    success: false,
                    message: 'Todos los campos son requeridos: apellido_paterno, apellido_materno, nombre'
                });
                return;
            }

            const estudianteActualizado = await this.estudiantePresentacion.actualizarEstudiante(
                registro,
                apellido_paterno.trim(),
                apellido_materno.trim(),
                nombre.trim()
            );

            if (!estudianteActualizado) {
                res.status(404).json({
                    success: false,
                    message: 'Estudiante no encontrado'
                });
                return;
            }

            res.status(200).json({
                success: true,
                data: estudianteActualizado,
                message: 'Estudiante actualizado exitosamente'
            });
        } catch (error) {
            console.error('Error al actualizar estudiante:', error);
            res.status(500).json({
                success: false,
                message: 'Error interno del servidor',
                error: error instanceof Error ? error.message : 'Error desconocido'
            });
        }
    }

    private async eliminarEstudiante(req: Request, res: Response): Promise<void> {
        try {
            const registro = parseInt(req.params.registro);

            if (isNaN(registro)) {
                res.status(400).json({
                    success: false,
                    message: 'El registro debe ser un número válido'
                });
                return;
            }

            const eliminado = await this.estudiantePresentacion.eliminarEstudiante(registro);

            if (!eliminado) {
                res.status(404).json({
                    success: false,
                    message: 'Estudiante no encontrado'
                });
                return;
            }

            res.status(200).json({
                success: true,
                message: 'Estudiante eliminado exitosamente'
            });
        } catch (error) {
            console.error('Error al eliminar estudiante:', error);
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
