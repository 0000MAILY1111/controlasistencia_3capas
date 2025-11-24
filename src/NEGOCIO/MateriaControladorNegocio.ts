import { Request, Response } from 'express';
import { ValidadorMateria, DatosMateria, DatosActualizacionMateria } from './ValidadorMateria';
import { ResultadoOperacion } from './ResultadoOperacion';


//// Clase que hace el rol de controlador de negocio para la entidad Materia
interface Materia {
    id: number;
    nombre: string;
    fechaCreacion: Date;
    fechaActualizacion: Date;
}

export class MateriaControladorNegocio {
    private materias: Materia[] = [
        {
            id: 1,
            nombre: 'Matemáticas',
            fechaCreacion: new Date('2024-01-15'),
            fechaActualizacion: new Date('2024-01-15')
        },
        {
            id: 2,
            nombre: 'Historia',
            fechaCreacion: new Date('2024-01-16'),
            fechaActualizacion: new Date('2024-01-16')
        },
        {
            id: 3,
            nombre: 'Física',
            fechaCreacion: new Date('2024-01-17'),
            fechaActualizacion: new Date('2024-01-17')
        }
    ];
    private siguienteId = 4;

    obtenerMaterias = async (req: Request, res: Response): Promise<void> => {
        try {
            const resultado = new ResultadoOperacion(
                true,
                this.materias,
                'Materias obtenidas exitosamente'
            );

            res.status(200).json({
                exito: resultado.exito,
                mensaje: resultado.mensaje,
                datos: resultado.datos
            });

        } catch (error) {
            console.error('Error en MateriaControladorNegocio.obtenerMaterias:', error);
            
            const resultado = new ResultadoOperacion(
                false,
                null,
                'Error interno del servidor al obtener materias'
            );

            res.status(500).json({
                exito: resultado.exito,
                mensaje: resultado.mensaje,
                error: error instanceof Error ? error.message : 'Error desconocido'
            });
        }
    };

   
    obtenerMateriaPorId = async (req: Request, res: Response): Promise<void> => {
        try {
            const validacionId = ValidadorMateria.validarId(req.params.id);
            
            if (!validacionId.exito) {
                res.status(400).json({
                    exito: false,
                    mensaje: validacionId.mensaje
                });
                return;
            }

            const materia = this.materias.find(m => m.id === validacionId.datos);

            if (!materia) {
                res.status(404).json({
                    exito: false,
                    mensaje: 'Materia no encontrada'
                });
                return;
            }

            const resultado = new ResultadoOperacion(
                true,
                materia,
                'Materia encontrada exitosamente'
            );

            res.status(200).json({
                exito: resultado.exito,
                mensaje: resultado.mensaje,
                datos: resultado.datos
            });

        } catch (error) {
            console.error('Error en MateriaControladorNegocio.obtenerMateriaPorId:', error);
            
            res.status(500).json({
                exito: false,
                mensaje: 'Error interno del servidor al obtener la materia',
                error: error instanceof Error ? error.message : 'Error desconocido'
            });
        }
    };

    
    crearMateria = async (req: Request, res: Response): Promise<void> => {
        try {
            const validacion = ValidadorMateria.validarCreacion(req.body);

            if (!validacion.exito || !validacion.datos) {
                res.status(400).json({
                    exito: false,
                    mensaje: validacion.mensaje
                });
                return;
            }

            const nombreExiste = this.materias.some(materia => 
                materia.nombre.toLowerCase() === validacion.datos!.descripcion!.toLowerCase()
            );

            if (nombreExiste) {
                res.status(409).json({
                    exito: false,
                    mensaje: 'Ya existe una materia con ese nombre'
                });
                return;
            }

            const nuevaMateria: Materia = {
                id: this.siguienteId++,
                nombre: validacion.datos.descripcion || '',
                fechaCreacion: new Date(),
                fechaActualizacion: new Date()
            };

            this.materias.push(nuevaMateria);

            const resultado = new ResultadoOperacion(
                true,
                nuevaMateria,
                'Materia creada exitosamente'
            );

            res.status(201).json({
                exito: resultado.exito,
                mensaje: resultado.mensaje,
                datos: resultado.datos
            });

        } catch (error) {
            console.error('Error en MateriaControladorNegocio.crearMateria:', error);
            
            res.status(500).json({
                exito: false,
                mensaje: 'Error interno del servidor al crear la materia',
                error: error instanceof Error ? error.message : 'Error desconocido'
            });
        }
    };

    
    actualizarMateria = async (req: Request, res: Response): Promise<void> => {
        try {
            const validacionId = ValidadorMateria.validarId(req.params.id);
            
            if (!validacionId.exito) {
                res.status(400).json({
                    exito: false,
                    mensaje: validacionId.mensaje
                });
                return;
            }

            const validacionDatos = ValidadorMateria.validarActualizacion(req.body);

            if (!validacionDatos.exito || !validacionDatos.datos) {
                res.status(400).json({
                    exito: false,
                    mensaje: validacionDatos.mensaje
                });
                return;
            }

            const indiceMateria = this.materias.findIndex(materia => materia.id === validacionId.datos);

            if (indiceMateria === -1) {
                res.status(404).json({
                    exito: false,
                    mensaje: 'Materia no encontrada'
                });
                return;
            }

            if (validacionDatos.datos.descripcion) {
                const nombreExiste = this.materias.some(materia => 
                    materia.id !== validacionId.datos &&
                    materia.nombre.toLowerCase() === validacionDatos.datos!.descripcion!.toLowerCase()
                );

                if (nombreExiste) {
                    res.status(409).json({
                        exito: false,
                        mensaje: 'Ya existe otra materia con ese nombre'
                    });
                    return;
                }
            }

            const materiaActualizada = {
                ...this.materias[indiceMateria],
                nombre: validacionDatos.datos.descripcion || this.materias[indiceMateria].nombre,
                fechaActualizacion: new Date()
            };

            this.materias[indiceMateria] = materiaActualizada;

            const resultado = new ResultadoOperacion(
                true,
                materiaActualizada,
                'Materia actualizada exitosamente'
            );

            res.status(200).json({
                exito: resultado.exito,
                mensaje: resultado.mensaje,
                datos: resultado.datos
            });

        } catch (error) {
            console.error('Error en MateriaControladorNegocio.actualizarMateria:', error);
            
            res.status(500).json({
                exito: false,
                mensaje: 'Error interno del servidor al actualizar la materia',
                error: error instanceof Error ? error.message : 'Error desconocido'
            });
        }
    };

   
    eliminarMateria = async (req: Request, res: Response): Promise<void> => {
        try {
            const validacionId = ValidadorMateria.validarId(req.params.id);
            
            if (!validacionId.exito) {
                res.status(400).json({
                    exito: false,
                    mensaje: validacionId.mensaje
                });
                return;
            }

            const indiceMateria = this.materias.findIndex(materia => materia.id === validacionId.datos);

            if (indiceMateria === -1) {
                res.status(404).json({
                    exito: false,
                    mensaje: 'Materia no encontrada'
                });
                return;
            }

            // TODO: Verificar si la materia tiene clases asociadas antes de eliminar
            // const tieneClasesAsociadas = await this.verificarClasesAsociadas(validacionId.datos);
            // if (tieneClasesAsociadas) {
            //     res.status(409).json({
            //         exito: false,
            //         mensaje: 'No se puede eliminar la materia porque tiene clases asociadas'
            //     });
            //     return;
            // }

            const materiaEliminada = this.materias[indiceMateria];
            this.materias.splice(indiceMateria, 1);

            const resultado = new ResultadoOperacion(
                true,
                materiaEliminada,
                'Materia eliminada exitosamente'
            );

            res.status(200).json({
                exito: resultado.exito,
                mensaje: resultado.mensaje,
                datos: resultado.datos
            });

        } catch (error) {
            console.error('Error en MateriaControladorNegocio.eliminarMateria:', error);
            
            res.status(500).json({
                exito: false,
                mensaje: 'Error interno del servidor al eliminar la materia',
                error: error instanceof Error ? error.message : 'Error desconocido'
            });
        }
    };

    
    buscarMaterias = async (req: Request, res: Response): Promise<void> => {
        try {
            const { termino } = req.query;

            if (!termino) {
                const resultado = new ResultadoOperacion(
                    true,
                    this.materias,
                    'Todas las materias obtenidas'
                );

                res.status(200).json({
                    exito: resultado.exito,
                    mensaje: resultado.mensaje,
                    datos: resultado.datos
                });
                return;
            }

            const validacionTermino = ValidadorMateria.validarTerminoBusqueda(termino);

            if (!validacionTermino.exito) {
                res.status(400).json({
                    exito: false,
                    mensaje: validacionTermino.mensaje
                });
                return;
            }

            const terminoBusqueda = validacionTermino.datos!.toLowerCase();
            const materiasEncontradas = this.materias.filter(materia =>
                materia.nombre.toLowerCase().includes(terminoBusqueda)
            );

            const resultado = new ResultadoOperacion(
                true,
                materiasEncontradas,
                `Se encontraron ${materiasEncontradas.length} materias`
            );

            res.status(200).json({
                exito: resultado.exito,
                mensaje: resultado.mensaje,
                datos: resultado.datos
            });

        } catch (error) {
            console.error('Error en MateriaControladorNegocio.buscarMaterias:', error);
            
            res.status(500).json({
                exito: false,
                mensaje: 'Error interno del servidor al buscar materias',
                error: error instanceof Error ? error.message : 'Error desconocido'
            });
        }
    };

    
    existeMateriaPorNombre(nombre: string): boolean {
        return this.materias.some(materia => 
            materia.nombre.toLowerCase() === nombre.toLowerCase()
        );
    }

    obtenerTotalMaterias(): number {
        return this.materias.length;
    }
}

export default new MateriaControladorNegocio();
