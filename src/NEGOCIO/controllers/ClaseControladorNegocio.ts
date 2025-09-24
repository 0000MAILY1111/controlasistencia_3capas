import { Request, Response } from 'express';

import { ServicioClase } from '../services/ServicioClase';
import { ValidadorClase } from '../validators/ValidadorClase';

export class ClaseControladorNegocio {
    private servicioClase: ServicioClase;
    private validador: ValidadorClase;

    constructor() {
        this.servicioClase = new ServicioClase();
        this.validador = new ValidadorClase();
    }

    public crearClase = async (req: Request, res: Response): Promise<void> => {
        try {
            const { nombre, materiaId, fecha, horaInicio, horaFin } = req.body;

            // Validar datos
            const datosValidos = this.validador.validarCreacionClase(nombre, materiaId, fecha, horaInicio, horaFin);
            if (!datosValidos.esValido) {
                res.status(400).json({ error: datosValidos.mensaje });
                return;
            }

            // Crear clase
            const nuevaClase = await this.servicioClase.crearClase({
                nombre,
                materiaId,
                fecha: new Date(fecha),
                horaInicio,
                horaFin
            });

            res.status(201).json(nuevaClase);
        } catch (error) {
            console.error('Error al crear clase:', error);
            res.status(500).json({ error: 'Error al crear la clase' });
        }
    }

    public obtenerClases = async (req: Request, res: Response): Promise<void> => {
        try {
            const clases = await this.servicioClase.obtenerTodasLasClases();
            res.json(clases);
        } catch (error) {
            console.error('Error al obtener clases:', error);
            res.status(500).json({ error: 'Error al obtener las clases' });
        }
    }

    public obtenerClasePorId = async (req: Request, res: Response): Promise<void> => {
        try {
            const claseId = parseInt(req.params.id);
            
            if (isNaN(claseId)) {
                res.status(400).json({ error: 'ID de clase inválido' });
                return;
            }

            const clase = await this.servicioClase.obtenerClasePorId(claseId);
            
            if (!clase) {
                res.status(404).json({ error: 'Clase no encontrada' });
                return;
            }

            res.json(clase);
        } catch (error) {
            console.error('Error al obtener clase:', error);
            res.status(500).json({ error: 'Error al obtener la clase' });
        }
    }

    public actualizarClase = async (req: Request, res: Response): Promise<void> => {
        try {
            const claseId = parseInt(req.params.id);
            const { nombre, materiaId, fecha, horaInicio, horaFin } = req.body;

            if (isNaN(claseId)) {
                res.status(400).json({ error: 'ID de clase inválido' });
                return;
            }

            // Validar datos
            const datosValidos = this.validador.validarActualizacionClase(nombre, materiaId, fecha, horaInicio, horaFin);
            if (!datosValidos.esValido) {
                res.status(400).json({ error: datosValidos.mensaje });
                return;
            }

            const claseActualizada = await this.servicioClase.actualizarClase(claseId, {
                nombre,
                materiaId,
                fecha: fecha ? new Date(fecha) : undefined,
                horaInicio,
                horaFin
            });

            if (!claseActualizada) {
                res.status(404).json({ error: 'Clase no encontrada' });
                return;
            }

            res.json(claseActualizada);
        } catch (error) {
            console.error('Error al actualizar clase:', error);
            res.status(500).json({ error: 'Error al actualizar la clase' });
        }
    }

    public eliminarClase = async (req: Request, res: Response): Promise<void> => {
        try {
            const claseId = parseInt(req.params.id);

            if (isNaN(claseId)) {
                res.status(400).json({ error: 'ID de clase inválido' });
                return;
            }

            const eliminada = await this.servicioClase.eliminarClase(claseId);

            if (!eliminada) {
                res.status(404).json({ error: 'Clase no encontrada' });
                return;
            }

            res.json({ mensaje: 'Clase eliminada correctamente' });
        } catch (error) {
            console.error('Error al eliminar clase:', error);
            res.status(500).json({ error: 'Error al eliminar la clase' });
        }
    }

    public obtenerClasesPorMateria = async (req: Request, res: Response): Promise<void> => {
        try {
            const materiaId = parseInt(req.params.materiaId);

            if (isNaN(materiaId)) {
                res.status(400).json({ error: 'ID de materia inválido' });
                return;
            }

            const clases = await this.servicioClase.obtenerClasesPorMateria(materiaId);
            res.json(clases);
        } catch (error) {
            console.error('Error al obtener clases por materia:', error);
            res.status(500).json({ error: 'Error al obtener las clases de la materia' });
        }
    }
}
