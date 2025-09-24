import { IClase } from '../../PRESENTACION/types/asistencia.types';

interface ICrearClase {
    nombre: string;
    materiaId: number;
    fecha: Date;
    horaInicio: string;
    horaFin: string;
}

interface IActualizarClase {
    nombre?: string;
    materiaId?: number;
    fecha?: Date;
    horaInicio?: string;
    horaFin?: string;
}

export class ServicioClase {
    constructor() {}

    public async crearClase(datosClase: ICrearClase): Promise<IClase> {
        try {
            // Aquí iría la lógica de creación en la base de datos
            const nuevaClase: IClase = {
                id: Date.now(), // Temporal, normalmente sería generado por la BD
                nombre: datosClase.nombre,
                materia: { id: datosClase.materiaId, nombre: 'Materia Temporal' }, // Se obtendría de la BD
                fecha: datosClase.fecha,
                horaInicio: datosClase.horaInicio,
                horaFin: datosClase.horaFin
            };
            
            return nuevaClase;
        } catch (error) {
            throw new Error('Error al crear la clase');
        }
    }

    public async obtenerTodasLasClases(): Promise<IClase[]> {
        try {
            // Aquí iría la lógica de consulta a la base de datos
            const clases: IClase[] = [
                {
                    id: 1,
                    nombre: 'Clase de Matemáticas',
                    materia: { id: 1, nombre: 'Matemáticas' },
                    fecha: new Date(),
                    horaInicio: '08:00',
                    horaFin: '10:00'
                },
                {
                    id: 2,
                    nombre: 'Clase de Física',
                    materia: { id: 2, nombre: 'Física' },
                    fecha: new Date(),
                    horaInicio: '10:00',
                    horaFin: '12:00'
                }
            ];
            
            return clases;
        } catch (error) {
            throw new Error('Error al obtener las clases');
        }
    }

    public async obtenerClasePorId(claseId: number): Promise<IClase | null> {
        try {
            // Aquí iría la lógica de consulta específica a la base de datos
            const clases = await this.obtenerTodasLasClases();
            return clases.find(clase => clase.id === claseId) || null;
        } catch (error) {
            throw new Error('Error al obtener la clase');
        }
    }

    public async actualizarClase(claseId: number, datosActualizacion: IActualizarClase): Promise<IClase | null> {
        try {
            // Aquí iría la lógica de actualización en la base de datos
            const claseExistente = await this.obtenerClasePorId(claseId);
            
            if (!claseExistente) {
                return null;
            }

            const claseActualizada: IClase = {
                ...claseExistente,
                nombre: datosActualizacion.nombre || claseExistente.nombre,
                fecha: datosActualizacion.fecha || claseExistente.fecha,
                horaInicio: datosActualizacion.horaInicio || claseExistente.horaInicio,
                horaFin: datosActualizacion.horaFin || claseExistente.horaFin
            };

            return claseActualizada;
        } catch (error) {
            throw new Error('Error al actualizar la clase');
        }
    }

    public async eliminarClase(claseId: number): Promise<boolean> {
        try {
            // Aquí iría la lógica de eliminación en la base de datos
            const claseExistente = await this.obtenerClasePorId(claseId);
            return claseExistente !== null;
        } catch (error) {
            throw new Error('Error al eliminar la clase');
        }
    }

    public async obtenerClasesPorMateria(materiaId: number): Promise<IClase[]> {
        try {
            // Aquí iría la lógica de consulta filtrada por materia
            const todasLasClases = await this.obtenerTodasLasClases();
            return todasLasClases.filter(clase => clase.materia.id === materiaId);
        } catch (error) {
            throw new Error('Error al obtener las clases de la materia');
        }
    }
}