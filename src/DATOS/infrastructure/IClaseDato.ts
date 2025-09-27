import { Clase } from '../Clase';

export interface IMateria {
    id: number;
    nombre: string;
}

export interface IClaseDato {
    id?: number;
    nombre: string;
    materia: IMateria;
    fecha: Date;
    horaInicio: string;
    horaFin: string;
    estado?: boolean;
}

export interface IClaseRepository {
    obtenerTodos(): Promise<IClaseDato[]>;
    obtenerPorId(id: number): Promise<IClaseDato | null>;
    crear(datos: {
        nombre: string;
        materiaId: number;
        fecha: Date;
        horaInicio: string;
        horaFin: string;
    }): Promise<IClaseDato>;
    actualizar(id: number, datos: {
        nombre?: string;
        materiaId?: number;
        fecha?: Date;
        horaInicio?: string;
        horaFin?: string;
    }): Promise<IClaseDato | null>;
    
    eliminar(id: number): Promise<boolean>;
    obtenerPorMateria(materiaId: number): Promise<IClaseDato[]>;
    obtenerPorFecha(fecha: Date): Promise<IClaseDato[]>;
    buscarPorNombre(nombre: string): Promise<IClaseDato[]>;
}

export interface ICrearClase {
    nombre: string;
    materiaId: number;
    fecha: Date;
    horaInicio: string;
    horaFin: string;
}

export interface IActualizarClase {
    nombre?: string;
    materiaId?: number;
    fecha?: Date;
    horaInicio?: string;
    horaFin?: string;
}