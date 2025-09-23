

import { Asistencia } from 'DATOS/Asistencia';
import { Estudiante } from 'DATOS/Estudiante';
// src/dominio/repositorios/IEstudianteRepositorio.ts


export interface IEstudianteRepositorio {
    obtenerTodos(): Promise<Estudiante[]>;
    obtenerPorId(id: number): Promise<Estudiante | null>;
}