import { Request, Response } from 'express';
import { ServicioGrupoSimple } from './ServicioGrupoSimple';
import { ValidadorGrupo } from './ValidadorGrupo';

/// Clase que hace el rol de controlador de negocio para la entidad Grupo

export class GrupoControladorNegocio {
    private servicioGrupo: ServicioGrupoSimple;
    private validador: ValidadorGrupo;

    constructor() {
        this.servicioGrupo = new ServicioGrupoSimple();
        this.validador = new ValidadorGrupo();
    }

    public obtenerTodosLosGrupos = async (req: Request, res: Response): Promise<void> => {
        try {
            const resultado = await this.servicioGrupo.obtenerTodosLosGrupos();
            
            if (resultado.exito) {
                res.status(200).json({
                    exito: true,
                    datos: resultado.datos,
                    mensaje: resultado.mensaje
                });
            } else {
                res.status(500).json({
                    exito: false,
                    mensaje: resultado.mensaje
                });
            }
        } catch (error) {
            console.error('Error en GrupoControladorNegocio.obtenerTodosLosGrupos:', error);
            res.status(500).json({
                exito: false,
                mensaje: 'Error interno del servidor'
            });
        }
    }

    public obtenerGrupoPorId = async (req: Request, res: Response): Promise<void> => {
        try {
            const { id } = req.params;
            const grupoId = parseInt(id);

            const validacionId = this.validador.validarId(grupoId);
            if (!validacionId.esValido) {
                res.status(400).json({
                    exito: false,
                    mensaje: validacionId.mensaje
                });
                return;
            }

            const resultado = await this.servicioGrupo.obtenerGrupoPorId(grupoId);
            
            if (resultado.exito && resultado.datos) {
                res.status(200).json({
                    exito: true,
                    datos: resultado.datos,
                    mensaje: resultado.mensaje
                });
            } else {
                res.status(404).json({
                    exito: false,
                    mensaje: resultado.mensaje
                });
            }
        } catch (error) {
            console.error('Error en GrupoControladorNegocio.obtenerGrupoPorId:', error);
            res.status(500).json({
                exito: false,
                mensaje: 'Error interno del servidor'
            });
        }
    }

    public crearGrupo = async (req: Request, res: Response): Promise<void> => {
        try {
            const { nombre } = req.body;

            const validacionDatos = this.validador.validarDatosCreacion({ nombre });
            if (!validacionDatos.esValido) {
                res.status(400).json({
                    exito: false,
                    mensaje: validacionDatos.mensaje
                });
                return;
            }

            const resultado = await this.servicioGrupo.crearGrupo({ nombre });
            
            if (resultado.exito) {
                res.status(201).json({
                    exito: true,
                    datos: resultado.datos,
                    mensaje: resultado.mensaje
                });
            } else {
                res.status(400).json({
                    exito: false,
                    mensaje: resultado.mensaje
                });
            }
        } catch (error) {
            console.error('Error en GrupoControladorNegocio.crearGrupo:', error);
            res.status(500).json({
                exito: false,
                mensaje: 'Error interno del servidor'
            });
        }
    }

    public actualizarGrupo = async (req: Request, res: Response): Promise<void> => {
        try {
            const { id } = req.params;
            const { nombre } = req.body;
            const grupoId = parseInt(id);

            const validacionId = this.validador.validarId(grupoId);
            if (!validacionId.esValido) {
                res.status(400).json({
                    exito: false,
                    mensaje: validacionId.mensaje
                });
                return;
            }

            const validacionDatos = this.validador.validarDatosActualizacion({ nombre });
            if (!validacionDatos.esValido) {
                res.status(400).json({
                    exito: false,
                    mensaje: validacionDatos.mensaje
                });
                return;
            }

            const resultado = await this.servicioGrupo.actualizarGrupo(grupoId, { nombre });
            
            if (resultado.exito && resultado.datos) {
                res.status(200).json({
                    exito: true,
                    datos: resultado.datos,
                    mensaje: resultado.mensaje
                });
            } else {
                res.status(404).json({
                    exito: false,
                    mensaje: resultado.mensaje
                });
            }
        } catch (error) {
            console.error('Error en GrupoControladorNegocio.actualizarGrupo:', error);
            res.status(500).json({
                exito: false,
                mensaje: 'Error interno del servidor'
            });
        }
    }

    public eliminarGrupo = async (req: Request, res: Response): Promise<void> => {
        try {
            const { id } = req.params;
            const grupoId = parseInt(id);

            const validacionId = this.validador.validarId(grupoId);
            if (!validacionId.esValido) {
                res.status(400).json({
                    exito: false,
                    mensaje: validacionId.mensaje
                });
                return;
            }

            const resultado = await this.servicioGrupo.eliminarGrupo(grupoId);
            
            if (resultado.exito) {
                res.status(200).json({
                    exito: true,
                    mensaje: resultado.mensaje
                });
            } else {
                res.status(404).json({
                    exito: false,
                    mensaje: resultado.mensaje
                });
            }
        } catch (error) {
            console.error('Error en GrupoControladorNegocio.eliminarGrupo:', error);
            res.status(500).json({
                exito: false,
                mensaje: 'Error interno del servidor'
            });
        }
    }

    public editarGrupo = async (req: Request, res: Response): Promise<void> => {
        try {
            const { id } = req.params;
            const { nombre } = req.body;
            const grupoId = parseInt(id);
            const validacionId = this.validador.validarId(grupoId);
            if (!validacionId.esValido) {
                res.status(400).json({
                    exito: false,
                    mensaje: validacionId.mensaje
                });
                return;
            }
            const validacionDatos = this.validador.validarDatosActualizacion({ nombre });
            if (!validacionDatos.esValido) {
                res.status(400).json({
                    exito: false,
                    mensaje: validacionDatos.mensaje
                });
                return;
            }
            const resultado = await this.servicioGrupo.actualizarGrupo(grupoId, { nombre });
            
            if (resultado.exito && resultado.datos) {
                res.status(200).json({
                    exito: true,
                    datos: resultado.datos,
                    mensaje: resultado.mensaje
                });
            }
            else {
                res.status(404).json({
                    exito: false,
                    mensaje: resultado.mensaje
                });
            }
        } catch (error) {
            console.error('Error en GrupoControladorNegocio.editarGrupo:', error);
            res.status(500).json({
                exito: false,
                mensaje: 'Error interno del servidor'
            });
        }
    }

   
}