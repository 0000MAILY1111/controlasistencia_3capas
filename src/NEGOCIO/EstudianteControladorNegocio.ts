import { Request, Response } from 'express';
import { ResultadoOperacion } from './ResultadoOperacion';

interface Estudiante {
    id: number;
    codigoRegistro: string;
    nombre: string;
    apellidoPaterno: string;
    apellidoMaterno: string;
    
}

interface DatosEstudiante {
    codigoRegistro: string;
    nombre: string;
    apellidoPaterno: string;
    apellidoMaterno: string;
}

interface DatosActualizacionEstudiante {
    nombre?: string;
    apellidoPaterno?: string;
    apellidoMaterno?: string;
}

export class EstudianteControladorNegocio {
    private estudiantes: Estudiante[] = [
        {
            id: 1,
            codigoRegistro: 'EST2024001',
            nombre: 'Juan',
            apellidoPaterno: 'Pérez',
            apellidoMaterno: 'García',
        },
        {
            id: 2,
            codigoRegistro: 'EST2024002',
            nombre: 'María',
            apellidoPaterno: 'López',
            apellidoMaterno: 'Martínez',
        },
        {
            id: 3,
            codigoRegistro: 'EST2024003',
            nombre: 'Carlos',
            apellidoPaterno: 'Rodríguez',
            apellidoMaterno: 'Sánchez',
        }
    ];
    private siguienteId = 4;

    /**
     * Obtiene todos los estudiantes
     */
    obtenerEstudiantes = async (req: Request, res: Response): Promise<void> => {
        try {
            const resultado = new ResultadoOperacion(
                true,
                this.estudiantes,
                'Estudiantes obtenidos exitosamente'
            );

            res.status(200).json({
                exito: resultado.exito,
                mensaje: resultado.mensaje,
                datos: resultado.datos
            });

        } catch (error) {
            console.error('Error en EstudianteControladorNegocio.obtenerEstudiantes:', error);
            
            const resultado = new ResultadoOperacion(
                false,
                null,
                'Error interno del servidor al obtener estudiantes'
            );

            res.status(500).json({
                exito: resultado.exito,
                mensaje: resultado.mensaje,
                error: error instanceof Error ? error.message : 'Error desconocido'
            });
        }
    };

    /**
     * Obtiene un estudiante por ID
     */
    obtenerEstudiantePorId = async (req: Request, res: Response): Promise<void> => {
        try {
            const id = parseInt(req.params.id);

            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    exito: false,
                    mensaje: 'ID de estudiante inválido'
                });
                return;
            }

            const estudiante = this.estudiantes.find(e => e.id === id);

            if (!estudiante) {
                res.status(404).json({
                    exito: false,
                    mensaje: 'Estudiante no encontrado'
                });
                return;
            }

            const resultado = new ResultadoOperacion(
                true,
                estudiante,
                'Estudiante encontrado exitosamente'
            );

            res.status(200).json({
                exito: resultado.exito,
                mensaje: resultado.mensaje,
                datos: resultado.datos
            });

        } catch (error) {
            console.error('Error en EstudianteControladorNegocio.obtenerEstudiantePorId:', error);
            
            res.status(500).json({
                exito: false,
                mensaje: 'Error interno del servidor al obtener el estudiante',
                error: error instanceof Error ? error.message : 'Error desconocido'
            });
        }
    };

    /**
     * Obtiene un estudiante por código de registro
     */
    obtenerEstudiantePorCodigo = async (req: Request, res: Response): Promise<void> => {
        try {
            const { codigo } = req.params;

            if (!codigo || typeof codigo !== 'string' || codigo.trim().length === 0) {
                res.status(400).json({
                    exito: false,
                    mensaje: 'Código de registro inválido'
                });
                return;
            }

            const estudiante = this.estudiantes.find(e => 
                e.codigoRegistro.toLowerCase() === codigo.toLowerCase().trim()
            );

            if (!estudiante) {
                res.status(404).json({
                    exito: false,
                    mensaje: 'Estudiante no encontrado con ese código'
                });
                return;
            }

            const resultado = new ResultadoOperacion(
                true,
                estudiante,
                'Estudiante encontrado exitosamente'
            );

            res.status(200).json({
                exito: resultado.exito,
                mensaje: resultado.mensaje,
                datos: resultado.datos
            });

        } catch (error) {
            console.error('Error en EstudianteControladorNegocio.obtenerEstudiantePorCodigo:', error);
            
            res.status(500).json({
                exito: false,
                mensaje: 'Error interno del servidor al obtener el estudiante',
                error: error instanceof Error ? error.message : 'Error desconocido'
            });
        }
    };

    /**
     * Crea un nuevo estudiante
     */
    crearEstudiante = async (req: Request, res: Response): Promise<void> => {
        try {
            const validacion = this.validarDatosEstudiante(req.body);

            if (!validacion.esValido) {
                res.status(400).json({
                    exito: false,
                    mensaje: validacion.mensaje
                });
                return;
            }

            const { codigoRegistro, nombre, apellidoPaterno, apellidoMaterno } = req.body;

            // Verificar que el código no esté duplicado
            const codigoExiste = this.estudiantes.some(estudiante => 
                estudiante.codigoRegistro.toLowerCase() === codigoRegistro.toLowerCase().trim()
            );

            if (codigoExiste) {
                res.status(409).json({
                    exito: false,
                    mensaje: 'Ya existe un estudiante con ese código de registro'
                });
                return;
            }

            // Crear nuevo estudiante
            const nuevoEstudiante: Estudiante = {
                id: this.siguienteId++,
                codigoRegistro: codigoRegistro.trim().toUpperCase(),
                nombre: nombre.trim(),
                apellidoPaterno: apellidoPaterno.trim(),
                apellidoMaterno: apellidoMaterno.trim(),
            };

            this.estudiantes.push(nuevoEstudiante);

            const resultado = new ResultadoOperacion(
                true,
                nuevoEstudiante,
                'Estudiante creado exitosamente'
            );

            res.status(201).json({
                exito: resultado.exito,
                mensaje: resultado.mensaje,
                datos: resultado.datos
            });

        } catch (error) {
            console.error('Error en EstudianteControladorNegocio.crearEstudiante:', error);
            
            res.status(500).json({
                exito: false,
                mensaje: 'Error interno del servidor al crear el estudiante',
                error: error instanceof Error ? error.message : 'Error desconocido'
            });
        }
    };

    /**
     * Actualiza un estudiante existente
     */
    actualizarEstudiante = async (req: Request, res: Response): Promise<void> => {
        try {
            const id = parseInt(req.params.id);

            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    exito: false,
                    mensaje: 'ID de estudiante inválido'
                });
                return;
            }

            const validacion = this.validarDatosActualizacion(req.body);

            if (!validacion.esValido) {
                res.status(400).json({
                    exito: false,
                    mensaje: validacion.mensaje
                });
                return;
            }

            const indiceEstudiante = this.estudiantes.findIndex(estudiante => estudiante.id === id);

            if (indiceEstudiante === -1) {
                res.status(404).json({
                    exito: false,
                    mensaje: 'Estudiante no encontrado'
                });
                return;
            }

            // Actualizar estudiante
            const estudianteActualizado = {
                ...this.estudiantes[indiceEstudiante],
                nombre: req.body.nombre?.trim() || this.estudiantes[indiceEstudiante].nombre,
                apellidoPaterno: req.body.apellidoPaterno?.trim() || this.estudiantes[indiceEstudiante].apellidoPaterno,
                apellidoMaterno: req.body.apellidoMaterno?.trim() || this.estudiantes[indiceEstudiante].apellidoMaterno,
                fechaActualizacion: new Date()
            };

            this.estudiantes[indiceEstudiante] = estudianteActualizado;

            const resultado = new ResultadoOperacion(
                true,
                estudianteActualizado,
                'Estudiante actualizado exitosamente'
            );

            res.status(200).json({
                exito: resultado.exito,
                mensaje: resultado.mensaje,
                datos: resultado.datos
            });

        } catch (error) {
            console.error('Error en EstudianteControladorNegocio.actualizarEstudiante:', error);
            
            res.status(500).json({
                exito: false,
                mensaje: 'Error interno del servidor al actualizar el estudiante',
                error: error instanceof Error ? error.message : 'Error desconocido'
            });
        }
    };

    /**
     * Elimina un estudiante
     */
    eliminarEstudiante = async (req: Request, res: Response): Promise<void> => {
        try {
            const id = parseInt(req.params.id);

            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    exito: false,
                    mensaje: 'ID de estudiante inválido'
                });
                return;
            }

            const indiceEstudiante = this.estudiantes.findIndex(estudiante => estudiante.id === id);

            if (indiceEstudiante === -1) {
                res.status(404).json({
                    exito: false,
                    mensaje: 'Estudiante no encontrado'
                });
                return;
            }

            const estudianteEliminado = this.estudiantes[indiceEstudiante];
            this.estudiantes.splice(indiceEstudiante, 1);

            const resultado = new ResultadoOperacion(
                true,
                estudianteEliminado,
                'Estudiante eliminado exitosamente'
            );

            res.status(200).json({
                exito: resultado.exito,
                mensaje: resultado.mensaje,
                datos: resultado.datos
            });

        } catch (error) {
            console.error('Error en EstudianteControladorNegocio.eliminarEstudiante:', error);
            
            res.status(500).json({
                exito: false,
                mensaje: 'Error interno del servidor al eliminar el estudiante',
                error: error instanceof Error ? error.message : 'Error desconocido'
            });
        }
    };

    /**
     * Busca estudiantes por término
     */
    buscarEstudiantes = async (req: Request, res: Response): Promise<void> => {
        try {
            const { termino } = req.query;

            if (!termino) {
                // Si no hay término, devolver todos los estudiantes
                const resultado = new ResultadoOperacion(
                    true,
                    this.estudiantes,
                    'Todos los estudiantes obtenidos'
                );

                res.status(200).json({
                    exito: resultado.exito,
                    mensaje: resultado.mensaje,
                    datos: resultado.datos
                });
                return;
            }

            if (typeof termino !== 'string' || termino.trim().length === 0) {
                res.status(400).json({
                    exito: false,
                    mensaje: 'Término de búsqueda inválido'
                });
                return;
            }

            const terminoBusqueda = termino.toString().toLowerCase().trim();
            const estudiantesEncontrados = this.estudiantes.filter(estudiante =>
                estudiante.nombre.toLowerCase().includes(terminoBusqueda) ||
                estudiante.apellidoPaterno.toLowerCase().includes(terminoBusqueda) ||
                estudiante.apellidoMaterno.toLowerCase().includes(terminoBusqueda) ||
                estudiante.codigoRegistro.toLowerCase().includes(terminoBusqueda)
            );

            const resultado = new ResultadoOperacion(
                true,
                estudiantesEncontrados,
                `Se encontraron ${estudiantesEncontrados.length} estudiantes`
            );

            res.status(200).json({
                exito: resultado.exito,
                mensaje: resultado.mensaje,
                datos: resultado.datos
            });

        } catch (error) {
            console.error('Error en EstudianteControladorNegocio.buscarEstudiantes:', error);
            
            res.status(500).json({
                exito: false,
                mensaje: 'Error interno del servidor al buscar estudiantes',
                error: error instanceof Error ? error.message : 'Error desconocido'
            });
        }
    };

    /**
     * Obtiene estadísticas de los estudiantes
     */
    obtenerEstadisticas = async (req: Request, res: Response): Promise<void> => {
        try {
            const estadisticas = {
                totalEstudiantes: this.estudiantes.length,
                estudiantesRecientes: this.estudiantes.filter(estudiante => {
                    const unaSemanaAtras = new Date();
                    unaSemanaAtras.setDate(unaSemanaAtras.getDate() - 7);
                }).length,
                fechaGeneracion: new Date()
            };

            const resultado = new ResultadoOperacion(
                true,
                estadisticas,
                'Estadísticas generadas exitosamente'
            );

            res.status(200).json({
                exito: resultado.exito,
                mensaje: resultado.mensaje,
                datos: resultado.datos
            });

        } catch (error) {
            console.error('Error en EstudianteControladorNegocio.obtenerEstadisticas:', error);
            
            res.status(500).json({
                exito: false,
                mensaje: 'Error interno del servidor al generar estadísticas',
                error: error instanceof Error ? error.message : 'Error desconocido'
            });
        }
    };

    /**
     * Valida los datos para crear un estudiante
     */
    private validarDatosEstudiante(datos: any): { esValido: boolean; mensaje: string } {
        if (!datos.codigoRegistro || typeof datos.codigoRegistro !== 'string') {
            return { esValido: false, mensaje: 'El código de registro es requerido' };
        }

        if (datos.codigoRegistro.trim().length < 6 || datos.codigoRegistro.trim().length > 15) {
            return { esValido: false, mensaje: 'El código de registro debe tener entre 6 y 15 caracteres' };
        }

        if (!datos.nombre || typeof datos.nombre !== 'string') {
            return { esValido: false, mensaje: 'El nombre es requerido' };
        }

        if (datos.nombre.trim().length < 2) {
            return { esValido: false, mensaje: 'El nombre debe tener al menos 2 caracteres' };
        }

        if (!datos.apellidoPaterno || typeof datos.apellidoPaterno !== 'string') {
            return { esValido: false, mensaje: 'El apellido paterno es requerido' };
        }

        if (datos.apellidoPaterno.trim().length < 2) {
            return { esValido: false, mensaje: 'El apellido paterno debe tener al menos 2 caracteres' };
        }

        if (!datos.apellidoMaterno || typeof datos.apellidoMaterno !== 'string') {
            return { esValido: false, mensaje: 'El apellido materno es requerido' };
        }

        if (datos.apellidoMaterno.trim().length < 2) {
            return { esValido: false, mensaje: 'El apellido materno debe tener al menos 2 caracteres' };
        }

        return { esValido: true, mensaje: 'Datos válidos' };
    }

    /**
     * Valida los datos para actualizar un estudiante
     */
    private validarDatosActualizacion(datos: any): { esValido: boolean; mensaje: string } {
        if (!datos || Object.keys(datos).length === 0) {
            return { esValido: false, mensaje: 'Debe proporcionar al menos un campo para actualizar' };
        }

        if (datos.nombre !== undefined) {
            if (typeof datos.nombre !== 'string' || datos.nombre.trim().length < 2) {
                return { esValido: false, mensaje: 'El nombre debe tener al menos 2 caracteres' };
            }
        }

        if (datos.apellidoPaterno !== undefined) {
            if (typeof datos.apellidoPaterno !== 'string' || datos.apellidoPaterno.trim().length < 2) {
                return { esValido: false, mensaje: 'El apellido paterno debe tener al menos 2 caracteres' };
            }
        }

        if (datos.apellidoMaterno !== undefined) {
            if (typeof datos.apellidoMaterno !== 'string' || datos.apellidoMaterno.trim().length < 2) {
                return { esValido: false, mensaje: 'El apellido materno debe tener al menos 2 caracteres' };
            }
        }

        return { esValido: true, mensaje: 'Datos válidos' };
    }

    /**
     * Verifica si existe un estudiante con el código dado
     */
    existeEstudiantePorCodigo(codigo: string): boolean {
        return this.estudiantes.some(estudiante => 
            estudiante.codigoRegistro.toLowerCase() === codigo.toLowerCase()
        );
    }

    /**
     * Obtiene el total de estudiantes
     */
    obtenerTotalEstudiantes(): number {
        return this.estudiantes.length;
    }
}

// Exportar instancia única (singleton)
export default new EstudianteControladorNegocio();
