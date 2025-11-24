export interface ResultadoValidacion {
    esValido: boolean;
    mensaje: string;
}

export class ValidadorGrupo {
    
    validarId(id: number): ResultadoValidacion {
        if (!id || isNaN(id) || id <= 0) {
            return {
                esValido: false,
                mensaje: 'El ID del grupo debe ser un número válido mayor a 0'
            };
        }

        return {
            esValido: true,
            mensaje: 'ID válido'
        };
    }

    validarDatosCreacion(datos: { nombre: string }): ResultadoValidacion {
        // Validar que el objeto datos exista
        if (!datos) {
            return {
                esValido: false,
                mensaje: 'Los datos del grupo son requeridos'
            };
        }

        // Validar nombre
        const validacionNombre = this.validarNombre(datos.nombre);
        if (!validacionNombre.esValido) {
            return validacionNombre;
        }

        return {
            esValido: true,
            mensaje: 'Datos válidos para creación'
        };
    }

    validarDatosActualizacion(datos: { nombre?: string }): ResultadoValidacion {
        // Validar que el objeto datos exista
        if (!datos) {
            return {
                esValido: false,
                mensaje: 'Los datos de actualización son requeridos'
            };
        }

        // Si se proporciona nombre, validarlo
        if (datos.nombre !== undefined) {
            const validacionNombre = this.validarNombre(datos.nombre);
            if (!validacionNombre.esValido) {
                return validacionNombre;
            }
        }

        // Verificar que al menos un campo esté presente
        if (datos.nombre === undefined) {
            return {
                esValido: false,
                mensaje: 'Se debe proporcionar al menos un campo para actualizar'
            };
        }

        return {
            esValido: true,
            mensaje: 'Datos válidos para actualización'
        };
    }

    private validarNombre(nombre: string): ResultadoValidacion {
        // Verificar que el nombre exista
        if (!nombre) {
            return {
                esValido: false,
                mensaje: 'El nombre del grupo es requerido'
            };
        }

        // Verificar que sea string
        if (typeof nombre !== 'string') {
            return {
                esValido: false,
                mensaje: 'El nombre del grupo debe ser una cadena de texto'
            };
        }

        // Verificar longitud mínima
        const nombreTrimmed = nombre.trim();
        if (nombreTrimmed.length === 0) {
            return {
                esValido: false,
                mensaje: 'El nombre del grupo no puede estar vacío'
            };
        }

        if (nombreTrimmed.length < 2) {
            return {
                esValido: false,
                mensaje: 'El nombre del grupo debe tener al menos 2 caracteres'
            };
        }

        // Verificar longitud máxima
        if (nombreTrimmed.length > 100) {
            return {
                esValido: false,
                mensaje: 'El nombre del grupo no puede exceder 100 caracteres'
            };
        }

        // Validar caracteres permitidos (letras, números, espacios, guiones)
        const caracteresValidos = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9\s\-_]+$/;
        if (!caracteresValidos.test(nombreTrimmed)) {
            return {
                esValido: false,
                mensaje: 'El nombre del grupo solo puede contener letras, números, espacios, guiones y guiones bajos'
            };
        }

        return {
            esValido: true,
            mensaje: 'Nombre válido'
        };
    }

    validarBusqueda(termino: string): ResultadoValidacion {
        if (!termino) {
            return {
                esValido: false,
                mensaje: 'El término de búsqueda es requerido'
            };
        }

        if (typeof termino !== 'string') {
            return {
                esValido: false,
                mensaje: 'El término de búsqueda debe ser una cadena de texto'
            };
        }

        const terminoTrimmed = termino.trim();
        if (terminoTrimmed.length === 0) {
            return {
                esValido: false,
                mensaje: 'El término de búsqueda no puede estar vacío'
            };
        }

        if (terminoTrimmed.length < 1) {
            return {
                esValido: false,
                mensaje: 'El término de búsqueda debe tener al menos 1 carácter'
            };
        }

        if (terminoTrimmed.length > 100) {
            return {
                esValido: false,
                mensaje: 'El término de búsqueda no puede exceder 100 caracteres'
            };
        }

        return {
            esValido: true,
            mensaje: 'Término de búsqueda válido'
        };
    }
}