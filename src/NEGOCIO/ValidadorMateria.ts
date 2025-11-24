import { ResultadoOperacion } from './ResultadoOperacion';

export interface DatosMateria {
    descripcion?: string;
}

export interface DatosActualizacionMateria {
    descripcion?: string;
}

export class ValidadorMateria {
    
    /**
     * Valida los datos para crear una nueva materia
     * @param datos - Datos de la materia a validar
     * @returns ResultadoOperacion con la validación
     */
    static validarCreacion(datos: DatosMateria): ResultadoOperacion<DatosMateria> {
        try {
            // Validar que los datos existan
            if (!datos) {
                return new ResultadoOperacion(false, null, 'Los datos de la materia son requeridos');
            }

            // Validar descripción
            const validacionDescripcion = this.validarDescripcion(datos.descripcion);
            if (!validacionDescripcion.exito) {
                return new ResultadoOperacion(false, null, validacionDescripcion.mensaje);
            }

            // Si todas las validaciones pasan, limpiar y normalizar datos
            const datosLimpios: DatosMateria = {
                descripcion: datos.descripcion?.trim() || '',
            };

            return new ResultadoOperacion(true, datosLimpios, 'Datos válidos para creación');

        } catch (error) {
            console.error('Error en ValidadorMateria.validarCreacion:', error);
            return new ResultadoOperacion(false, null, 'Error interno de validación');
        }
    }

    /**
     * Valida los datos para actualizar una materia existente
     * @param datos - Datos de actualización a validar
     * @returns ResultadoOperacion con la validación
     */
    static validarActualizacion(datos: DatosActualizacionMateria): ResultadoOperacion<DatosActualizacionMateria> {
        try {
            // Validar que los datos existan
            if (!datos) {
                return new ResultadoOperacion(false, null, 'Los datos de actualización son requeridos');
            }

            // Verificar que al menos un campo esté presente para actualizar
            if (datos.descripcion === undefined) {
                return new ResultadoOperacion(false, null, 'Debe proporcionar al menos un campo para actualizar');
            }

            const datosLimpios: DatosActualizacionMateria = {};

            // Validar descripción si está presente
            if (datos.descripcion !== undefined) {
                const validacionDescripcion = this.validarDescripcion(datos.descripcion);
                if (!validacionDescripcion.exito) {
                    return new ResultadoOperacion(false, null, validacionDescripcion.mensaje);
                }
                datosLimpios.descripcion = datos.descripcion.trim();
            }

            return new ResultadoOperacion(true, datosLimpios, 'Datos válidos para actualización');

        } catch (error) {
            console.error('Error en ValidadorMateria.validarActualizacion:', error);
            return new ResultadoOperacion(false, null, 'Error interno de validación');
        }
    }

    /**
     * Valida un ID de materia
     * @param id - ID a validar
     * @returns ResultadoOperacion con la validación
     */
    static validarId(id: any): ResultadoOperacion<number> {
        try {
            if (id === null || id === undefined) {
                return new ResultadoOperacion(false, 0, 'El ID de la materia es requerido');
            }

            const idNumerico = Number(id);

            if (isNaN(idNumerico)) {
                return new ResultadoOperacion(false, 0, 'El ID de la materia debe ser un número válido');
            }

            if (!Number.isInteger(idNumerico) || idNumerico <= 0) {
                return new ResultadoOperacion(false, 0, 'El ID de la materia debe ser un número entero positivo');
            }

            return new ResultadoOperacion(true, idNumerico, 'ID válido');

        } catch (error) {
            console.error('Error en ValidadorMateria.validarId:', error);
            return new ResultadoOperacion(false, 0, 'Error interno de validación del ID');
        }
    }

    /**
     * Valida una descripción de materia
     * @param descripcion - Descripción a validar
     * @returns ResultadoOperacion con la validación
     */
    private static validarDescripcion(descripcion: any): ResultadoOperacion<string> {
        if (descripcion === null || descripcion === undefined) {
            return new ResultadoOperacion(true, '', 'Descripción válida (vacía)');
        }

        if (typeof descripcion !== 'string') {
            return new ResultadoOperacion(false, '', 'La descripción de la materia debe ser texto');
        }

        const descripcionLimpia = descripcion.trim();

        if (descripcionLimpia.length > 500) {
            return new ResultadoOperacion(false, '', 'La descripción de la materia no puede exceder 500 caracteres');
        }

        return new ResultadoOperacion(true, descripcionLimpia, 'Descripción válida');
    }

    /**
     * Valida parámetros de búsqueda
     * @param termino - Término de búsqueda
     * @returns ResultadoOperacion con la validación
     */
    static validarTerminoBusqueda(termino: any): ResultadoOperacion<string> {
        try {
            if (!termino) {
                return new ResultadoOperacion(false, '', 'El término de búsqueda es requerido');
            }

            if (typeof termino !== 'string') {
                return new ResultadoOperacion(false, '', 'El término de búsqueda debe ser texto');
            }

            const terminoLimpio = termino.trim();

            if (terminoLimpio.length < 1) {
                return new ResultadoOperacion(false, '', 'El término de búsqueda debe tener al menos 1 caracter');
            }

            if (terminoLimpio.length > 100) {
                return new ResultadoOperacion(false, '', 'El término de búsqueda no puede exceder 100 caracteres');
            }

            return new ResultadoOperacion(true, terminoLimpio, 'Término de búsqueda válido');

        } catch (error) {
            console.error('Error en ValidadorMateria.validarTerminoBusqueda:', error);
            return new ResultadoOperacion(false, '', 'Error interno de validación del término de búsqueda');
        }
    }
}
        