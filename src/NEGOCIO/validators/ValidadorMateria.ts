import { ResultadoOperacion } from '../utils/ResultadoOperacion';

export interface DatosMateria {
    nombre: string;
    descripcion?: string;
    creditos: number;
    grupoId: number;
}

export interface DatosActualizacionMateria {
    nombre?: string;
    descripcion?: string;
    creditos?: number;
    grupoId?: number;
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

            // Validar nombre
            const validacionNombre = this.validarNombre(datos.nombre);
            if (!validacionNombre.exito) {
                return new ResultadoOperacion(false, null, validacionNombre.mensaje);
            }

            // Validar descripción (opcional pero si existe debe ser válida)
            if (datos.descripcion !== undefined) {
                const validacionDescripcion = this.validarDescripcion(datos.descripcion);
                if (!validacionDescripcion.exito) {
                    return new ResultadoOperacion(false, null, validacionDescripcion.mensaje);
                }
            }

            // Validar créditos
            const validacionCreditos = this.validarCreditos(datos.creditos);
            if (!validacionCreditos.exito) {
                return new ResultadoOperacion(false, null, validacionCreditos.mensaje);
            }

            // Validar ID del grupo
            const validacionGrupoId = this.validarGrupoId(datos.grupoId);
            if (!validacionGrupoId.exito) {
                return new ResultadoOperacion(false, null, validacionGrupoId.mensaje);
            }

            // Si todas las validaciones pasan, limpiar y normalizar datos
            const datosLimpios: DatosMateria = {
                nombre: datos.nombre.trim(),
                descripcion: datos.descripcion?.trim() || '',
                creditos: Number(datos.creditos),
                grupoId: Number(datos.grupoId)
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
            const camposParaActualizar = ['nombre', 'descripcion', 'creditos', 'grupoId'];
            const tieneAlgunCampo = camposParaActualizar.some(campo => datos[campo as keyof DatosActualizacionMateria] !== undefined);
            
            if (!tieneAlgunCampo) {
                return new ResultadoOperacion(false, null, 'Debe proporcionar al menos un campo para actualizar');
            }

            const datosLimpios: DatosActualizacionMateria = {};

            // Validar nombre si está presente
            if (datos.nombre !== undefined) {
                const validacionNombre = this.validarNombre(datos.nombre);
                if (!validacionNombre.exito) {
                    return new ResultadoOperacion(false, null, validacionNombre.mensaje);
                }
                datosLimpios.nombre = datos.nombre.trim();
            }

            // Validar descripción si está presente
            if (datos.descripcion !== undefined) {
                const validacionDescripcion = this.validarDescripcion(datos.descripcion);
                if (!validacionDescripcion.exito) {
                    return new ResultadoOperacion(false, null, validacionDescripcion.mensaje);
                }
                datosLimpios.descripcion = datos.descripcion.trim();
            }

            // Validar créditos si están presentes
            if (datos.creditos !== undefined) {
                const validacionCreditos = this.validarCreditos(datos.creditos);
                if (!validacionCreditos.exito) {
                    return new ResultadoOperacion(false, null, validacionCreditos.mensaje);
                }
                datosLimpios.creditos = Number(datos.creditos);
            }

            // Validar ID del grupo si está presente
            if (datos.grupoId !== undefined) {
                const validacionGrupoId = this.validarGrupoId(datos.grupoId);
                if (!validacionGrupoId.exito) {
                    return new ResultadoOperacion(false, null, validacionGrupoId.mensaje);
                }
                datosLimpios.grupoId = Number(datos.grupoId);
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
            // Verificar que el ID exista
            if (id === null || id === undefined) {
                return new ResultadoOperacion(false, 0, 'El ID de la materia es requerido');
            }

            // Convertir a número
            const idNumerico = Number(id);

            // Verificar que sea un número válido
            if (isNaN(idNumerico)) {
                return new ResultadoOperacion(false, 0, 'El ID de la materia debe ser un número válido');
            }

            // Verificar que sea un entero positivo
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
     * Valida un nombre de materia
     * @param nombre - Nombre a validar
     * @returns ResultadoOperacion con la validación
     */
    private static validarNombre(nombre: any): ResultadoOperacion<string> {
        // Verificar que el nombre exista
        if (!nombre) {
            return new ResultadoOperacion(false, '', 'El nombre de la materia es requerido');
        }

        // Verificar que sea string
        if (typeof nombre !== 'string') {
            return new ResultadoOperacion(false, '', 'El nombre de la materia debe ser texto');
        }

        // Limpiar espacios
        const nombreLimpio = nombre.trim();

        // Verificar longitud mínima
        if (nombreLimpio.length < 2) {
            return new ResultadoOperacion(false, '', 'El nombre de la materia debe tener al menos 2 caracteres');
        }

        // Verificar longitud máxima
        if (nombreLimpio.length > 100) {
            return new ResultadoOperacion(false, '', 'El nombre de la materia no puede exceder 100 caracteres');
        }

        // Verificar caracteres válidos (letras, números, espacios, guiones, puntos)
        const patronValido = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9\s\-\.]+$/;
        if (!patronValido.test(nombreLimpio)) {
            return new ResultadoOperacion(false, '', 'El nombre de la materia contiene caracteres no válidos');
        }

        return new ResultadoOperacion(true, nombreLimpio, 'Nombre válido');
    }

    /**
     * Valida una descripción de materia
     * @param descripcion - Descripción a validar
     * @returns ResultadoOperacion con la validación
     */
    private static validarDescripcion(descripcion: any): ResultadoOperacion<string> {
        // La descripción es opcional, si es null o undefined es válida
        if (descripcion === null || descripcion === undefined) {
            return new ResultadoOperacion(true, '', 'Descripción válida (vacía)');
        }

        // Verificar que sea string
        if (typeof descripcion !== 'string') {
            return new ResultadoOperacion(false, '', 'La descripción de la materia debe ser texto');
        }

        // Limpiar espacios
        const descripcionLimpia = descripcion.trim();

        // Verificar longitud máxima
        if (descripcionLimpia.length > 500) {
            return new ResultadoOperacion(false, '', 'La descripción de la materia no puede exceder 500 caracteres');
        }

        return new ResultadoOperacion(true, descripcionLimpia, 'Descripción válida');
    }

    /**
     * Valida los créditos de una materia
     * @param creditos - Créditos a validar
     * @returns ResultadoOperacion con la validación
     */
    private static validarCreditos(creditos: any): ResultadoOperacion<number> {
        // Verificar que los créditos existan
        if (creditos === null || creditos === undefined) {
            return new ResultadoOperacion(false, 0, 'Los créditos de la materia son requeridos');
        }

        // Convertir a número
        const creditosNumerico = Number(creditos);

        // Verificar que sea un número válido
        if (isNaN(creditosNumerico)) {
            return new ResultadoOperacion(false, 0, 'Los créditos deben ser un número válido');
        }

        // Verificar que sea un entero positivo
        if (!Number.isInteger(creditosNumerico) || creditosNumerico <= 0) {
            return new ResultadoOperacion(false, 0, 'Los créditos deben ser un número entero positivo');
        }

        // Verificar rango válido (típicamente entre 1 y 10 créditos)
        if (creditosNumerico > 10) {
            return new ResultadoOperacion(false, 0, 'Los créditos no pueden ser mayores a 10');
        }

        return new ResultadoOperacion(true, creditosNumerico, 'Créditos válidos');
    }

    /**
     * Valida un ID de grupo
     * @param grupoId - ID del grupo a validar
     * @returns ResultadoOperacion con la validación
     */
    private static validarGrupoId(grupoId: any): ResultadoOperacion<number> {
        // Verificar que el ID del grupo exista
        if (grupoId === null || grupoId === undefined) {
            return new ResultadoOperacion(false, 0, 'El ID del grupo es requerido');
        }

        // Convertir a número
        const grupoIdNumerico = Number(grupoId);

        // Verificar que sea un número válido
        if (isNaN(grupoIdNumerico)) {
            return new ResultadoOperacion(false, 0, 'El ID del grupo debe ser un número válido');
        }

        // Verificar que sea un entero positivo
        if (!Number.isInteger(grupoIdNumerico) || grupoIdNumerico <= 0) {
            return new ResultadoOperacion(false, 0, 'El ID del grupo debe ser un número entero positivo');
        }

        return new ResultadoOperacion(true, grupoIdNumerico, 'ID del grupo válido');
    }

    /**
     * Valida parámetros de búsqueda
     * @param termino - Término de búsqueda
     * @returns ResultadoOperacion con la validación
     */
    static validarTerminoBusqueda(termino: any): ResultadoOperacion<string> {
        try {
            // Verificar que el término exista
            if (!termino) {
                return new ResultadoOperacion(false, '', 'El término de búsqueda es requerido');
            }

            // Verificar que sea string
            if (typeof termino !== 'string') {
                return new ResultadoOperacion(false, '', 'El término de búsqueda debe ser texto');
            }

            // Limpiar espacios
            const terminoLimpio = termino.trim();

            // Verificar longitud mínima
            if (terminoLimpio.length < 1) {
                return new ResultadoOperacion(false, '', 'El término de búsqueda debe tener al menos 1 caracter');
            }

            // Verificar longitud máxima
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
