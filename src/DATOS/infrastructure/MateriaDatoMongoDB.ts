import { IMateriaDato } from './IMateriaDato';
import { Materia } from '../Materia';
import { MateriaModel, IMateriaDocument } from '../models/MateriaModel';
import { ConexionMongoDB } from '../ConexionMongoDB';

export class MateriaDatoMongoDB implements IMateriaDato {
    
    constructor() {
        // Asegurar que la conexión esté establecida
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

    async obtenerTodos(): Promise<Materia[]> {
        try {
            const materias: IMateriaDocument[] = await MateriaModel.find({}).sort({ nombre: 1 });
            
            return materias.map(materia => new Materia(
                materia._id.toString(), // Usar _id de MongoDB como string
                materia.nombre
            ));
        } catch (error) {
            console.error('Error al obtener todas las materias:', error);
            throw new Error('No se pudieron obtener las materias');
        }
    }

    async obtenerPorId(id: string): Promise<Materia | null> {
        try {
            const materia: IMateriaDocument | null = await MateriaModel.findById(id);
            
            if (!materia) {
                return null;
            }

            return new Materia(
                materia._id.toString(),
                materia.nombre
            );
        } catch (error) {
            console.error('Error al obtener materia por ID:', error);
            throw new Error(`No se pudo obtener la materia con ID: ${id}`);
        }
    }

    async crear(nombre: string): Promise<Materia> {
        try {
            const nuevaMateria = new MateriaModel({
                nombre: nombre.trim()
            });

            const materiaGuardada: IMateriaDocument = await nuevaMateria.save();

            return new Materia(
                materiaGuardada._id.toString(),
                materiaGuardada.nombre
            );
        } catch (error) {
            console.error('Error al crear materia:', error);
            throw new Error('No se pudo crear la materia');
        }
    }

    async actualizar(id: string, nombre: string): Promise<Materia | null> {
        try {
            const materiaActualizada: IMateriaDocument | null = await MateriaModel.findByIdAndUpdate(
                id,
                { nombre: nombre.trim() },
                { new: true, runValidators: true }
            );

            if (!materiaActualizada) {
                return null;
            }

            return new Materia(
                materiaActualizada._id.toString(),
                materiaActualizada.nombre
            );
        } catch (error) {
            console.error('Error al actualizar materia:', error);
            throw new Error(`No se pudo actualizar la materia con ID: ${id}`);
        }
    }

    async eliminar(id: string): Promise<boolean> {
        try {
            const resultado = await MateriaModel.findByIdAndDelete(id);
            return resultado !== null;
        } catch (error) {
            console.error('Error al eliminar materia:', error);
            throw new Error(`No se pudo eliminar la materia con ID: ${id}`);
        }
    }
}
