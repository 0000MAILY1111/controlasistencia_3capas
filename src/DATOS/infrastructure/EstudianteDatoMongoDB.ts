import { IEstudianteDato } from './IEstudianteDato';
import { Estudiante } from '../Estudiante';
import { EstudianteModel, IEstudianteDocument } from '../models/EstudianteModel';
import { ConexionMongoDB } from '../ConexionMongoDB';

export class EstudianteDatoMongoDB implements IEstudianteDato {
    
    constructor() {
        this.inicializarConexion();
    }

    private async inicializarConexion(): Promise<void> {
        try {
            await ConexionMongoDB.conectar();
        } catch (error) {
            console.error('Error al inicializar conexión MongoDB:', error);
            throw error;
        }
    }

    async obtenerTodos(): Promise<Estudiante[]> {
        try {
            const estudiantes: IEstudianteDocument[] = await EstudianteModel.find({})
                .sort({ apellido_paterno: 1, apellido_materno: 1, nombre: 1 });
            
            return estudiantes.map(estudiante => new Estudiante(
                estudiante.registro,
                estudiante.apellido_paterno,
                estudiante.apellido_materno,
                estudiante.nombre,
                estudiante.email,
                estudiante.telefono,
                estudiante.grupo
            ));
        } catch (error) {
            console.error('Error al obtener todos los estudiantes:', error);
            throw new Error('No se pudieron obtener los estudiantes');
        }
    }

    async obtenerPorRegistro(registro: number): Promise<Estudiante | null> {
        try {
            const estudiante: IEstudianteDocument | null = await EstudianteModel.findOne({ registro });
            
            if (!estudiante) {
                return null;
            }

            return new Estudiante(
                estudiante.registro,
                estudiante.apellido_paterno,
                estudiante.apellido_materno,
                estudiante.nombre,
                estudiante.email,
                estudiante.telefono,
                estudiante.grupo
            );
        } catch (error) {
            console.error('Error al obtener estudiante por registro:', error);
            throw new Error(`No se pudo obtener el estudiante con registro: ${registro}`);
        }
    }

    async crear(registro: number, apellido_paterno: string, apellido_materno: string, nombre: string, email?: string, telefono?: string, grupo?: string): Promise<Estudiante> {
        try {
            // Verificar si el registro ya existe
            const existeEstudiante = await EstudianteModel.findOne({ registro });
            if (existeEstudiante) {
                throw new Error(`Ya existe un estudiante con el registro: ${registro}`);
            }

            const nuevoEstudiante = new EstudianteModel({
                registro,
                apellido_paterno: apellido_paterno.trim(),
                apellido_materno: apellido_materno.trim(),
                nombre: nombre.trim(),
                email: email?.trim(),
                telefono: telefono?.trim(),
                grupo: grupo
            });

            const estudianteGuardado: IEstudianteDocument = await nuevoEstudiante.save();

            return new Estudiante(
                estudianteGuardado.registro,
                estudianteGuardado.apellido_paterno,
                estudianteGuardado.apellido_materno,
                estudianteGuardado.nombre,
                estudianteGuardado.email,
                estudianteGuardado.telefono,
                estudianteGuardado.grupo
            );
        } catch (error) {
            console.error('Error al crear estudiante:', error);
            if (error instanceof Error) {
                throw error;
            }
            throw new Error('No se pudo crear el estudiante');
        }
    }

    async actualizar(registro: number, apellido_paterno: string, apellido_materno: string, nombre: string, email?: string, telefono?: string, grupo?: string): Promise<Estudiante | null> {
        try {
            const estudianteActualizado: IEstudianteDocument | null = await EstudianteModel.findOneAndUpdate(
                { registro },
                { 
                    apellido_paterno: apellido_paterno.trim(),
                    apellido_materno: apellido_materno.trim(),
                    nombre: nombre.trim(),
                    email: email?.trim(),
                    telefono: telefono?.trim(),
                    grupo: grupo
                },
                { new: true, runValidators: true }
            );

            if (!estudianteActualizado) {
                return null;
            }

            return new Estudiante(
                estudianteActualizado.registro,
                estudianteActualizado.apellido_paterno,
                estudianteActualizado.apellido_materno,
                estudianteActualizado.nombre,
                estudianteActualizado.email,
                estudianteActualizado.telefono,
                estudianteActualizado.grupo
            );
        } catch (error) {
            console.error('Error al actualizar estudiante:', error);
            throw new Error(`No se pudo actualizar el estudiante con registro: ${registro}`);
        }
    }

    async eliminar(registro: number): Promise<boolean> {
        try {
            const resultado = await EstudianteModel.findOneAndDelete({ registro });
            return resultado !== null;
        } catch (error) {
            console.error('Error al eliminar estudiante:', error);
            throw new Error(`No se pudo eliminar el estudiante con registro: ${registro}`);
        }
    }
}
