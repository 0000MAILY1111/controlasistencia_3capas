import { Grupo } from '../../DATOS/Grupo';
import { IGrupoDato } from '../../DATOS/infrastructure/IGrupoDato';
import { GrupoDatoPostgres } from '../../DATOS/infrastructure/GrupoDatoPostgres';
import { ResultadoOperacion } from '../utils/ResultadoOperacion';

export class ServicioGrupo {
    private grupoDato: IGrupoDato;

    constructor() {
        this.grupoDato = new GrupoDatoPostgres();
    }

    async obtenerTodosLosGrupos(): Promise<ResultadoOperacion<Grupo[]>> {
        try {
            const grupos = await this.grupoDato.obtenerTodos();
            return new ResultadoOperacion(true, grupos, 'Grupos obtenidos exitosamente');
        } catch (error) {
            console.error('Error en ServicioGrupo.obtenerTodosLosGrupos:', error);
            return new ResultadoOperacion(false, [], 'Error al obtener los grupos');
        }
    }

    async obtenerGrupoPorId(id: number): Promise<ResultadoOperacion<Grupo | null>> {
        try {
            if (!id || id <= 0) {
                return new ResultadoOperacion(false, null, 'ID de grupo inválido');
            }

            const grupo = await this.grupoDato.obtenerPorId(id);
            if (!grupo) {
                return new ResultadoOperacion(false, null, 'Grupo no encontrado');
            }

            return new ResultadoOperacion(true, grupo, 'Grupo obtenido exitosamente');
        } catch (error) {
            console.error('Error en ServicioGrupo.obtenerGrupoPorId:', error);
            return new ResultadoOperacion(false, null, 'Error al obtener el grupo');
        }
    }

    async crearGrupo(datosGrupo: { 
        nombre: string; 
        descripcion?: string; 
        sigla?: string; 
    }): Promise<ResultadoOperacion<Grupo>> {
        try {
            if (!datosGrupo.nombre || datosGrupo.nombre.trim().length === 0) {
                return new ResultadoOperacion(false, null, 'El nombre del grupo es requerido');
            }

            if (datosGrupo.nombre.trim().length < 2) {
                return new ResultadoOperacion(false, null, 'El nombre del grupo debe tener al menos 2 caracteres');
            }

            if (datosGrupo.nombre.trim().length > 100) {
                return new ResultadoOperacion(false, null, 'El nombre del grupo no puede exceder 100 caracteres');
            }

            const todosLosGrupos = await this.grupoDato.obtenerTodos();
            const grupoExistente = todosLosGrupos.find(g => 
                g.nombre.toLowerCase() === datosGrupo.nombre.trim().toLowerCase()
            );
            if (grupoExistente) {
                return new ResultadoOperacion(false, null, 'Ya existe un grupo con ese nombre');
            }

            // Crear el nuevo grupo
            const nuevoGrupo = await this.grupoDato.crear({
                nombre: datosGrupo.nombre.trim(),
                descripcion: datosGrupo.descripcion?.trim() || '',
                sigla: datosGrupo.sigla?.trim() || this.generarSigla(datosGrupo.nombre.trim())
            });

            return new ResultadoOperacion(true, nuevoGrupo, 'Grupo creado exitosamente');

        } catch (error) {
            console.error('Error en ServicioGrupo.crearGrupo:', error);
            return new ResultadoOperacion(false, null, 'Error al crear el grupo');
        }
    }

    async actualizarGrupo(id: number, datosActualizacion: { 
        nombre?: string; 
        descripcion?: string; 
        sigla?: string; 
    }): Promise<ResultadoOperacion<Grupo | null>> {
        try {
            if (!id || id <= 0) {
                return new ResultadoOperacion(false, null, 'ID de grupo inválido');
            }

            const grupoExistente = await this.grupoDato.obtenerPorId(id);
            if (!grupoExistente) {
                return new ResultadoOperacion(false, null, 'Grupo no encontrado');
            }

            if (datosActualizacion.nombre !== undefined) {
                if (!datosActualizacion.nombre || datosActualizacion.nombre.trim().length === 0) {
                    return new ResultadoOperacion(false, null, 'El nombre del grupo es requerido');
                }

                if (datosActualizacion.nombre.trim().length < 2) {
                    return new ResultadoOperacion(false, null, 'El nombre del grupo debe tener al menos 2 caracteres');
                }

                if (datosActualizacion.nombre.trim().length > 100) {
                    return new ResultadoOperacion(false, null, 'El nombre del grupo no puede exceder 100 caracteres');
                }

                const todosLosGrupos = await this.grupoDato.obtenerTodos();
                const grupoConMismoNombre = todosLosGrupos.find(g => 
                    g.nombre.toLowerCase() === datosActualizacion.nombre!.trim().toLowerCase() && g.id !== id
                );
                if (grupoConMismoNombre) {
                    return new ResultadoOperacion(false, null, 'Ya existe otro grupo con ese nombre');
                }

                datosActualizacion.nombre = datosActualizacion.nombre.trim();
            }

            if (datosActualizacion.descripcion !== undefined) {
                datosActualizacion.descripcion = datosActualizacion.descripcion.trim();
            }

            if (datosActualizacion.sigla !== undefined) {
                if (datosActualizacion.sigla.trim().length > 10) {
                    return new ResultadoOperacion(false, null, 'La sigla no puede exceder 10 caracteres');
                }
                datosActualizacion.sigla = datosActualizacion.sigla.trim().toUpperCase();
            }

            const grupoActualizado = await this.grupoDato.actualizar(id, datosActualizacion);
            if (!grupoActualizado) {
                return new ResultadoOperacion(false, null, 'No se pudo actualizar el grupo');
            }

            return new ResultadoOperacion(true, grupoActualizado, 'Grupo actualizado exitosamente');
        } catch (error) {
            console.error('Error en ServicioGrupo.actualizarGrupo:', error);
            return new ResultadoOperacion(false, null, 'Error al actualizar el grupo');
        }
    }

    async eliminarGrupo(id: number): Promise<ResultadoOperacion<boolean>> {
        try {
            if (!id || id <= 0) {
                return new ResultadoOperacion(false, false, 'ID de grupo inválido');
            }

            const grupoExistente = await this.grupoDato.obtenerPorId(id);
            if (!grupoExistente) {
                return new ResultadoOperacion(false, false, 'Grupo no encontrado');
            }


            const eliminado = await this.grupoDato.eliminar(id);
            if (!eliminado) {
                return new ResultadoOperacion(false, false, 'No se pudo eliminar el grupo');
            }

            return new ResultadoOperacion(true, true, 'Grupo eliminado exitosamente');
        } catch (error) {
            console.error('Error en ServicioGrupo.eliminarGrupo:', error);
            return new ResultadoOperacion(false, false, 'Error al eliminar el grupo');
        }
    }

    async buscarGruposPorNombre(nombre: string): Promise<ResultadoOperacion<Grupo[]>> {
        try {
            if (!nombre || nombre.trim().length === 0) {
                return new ResultadoOperacion(false, [], 'Nombre de búsqueda requerido');
            }

            const todosLosGrupos = await this.grupoDato.obtenerTodos();
            const gruposFiltrados = todosLosGrupos.filter(grupo => 
                grupo.nombre.toLowerCase().includes(nombre.trim().toLowerCase())
            );

            return new ResultadoOperacion(true, gruposFiltrados, 'Búsqueda completada exitosamente');
        } catch (error) {
            console.error('Error en ServicioGrupo.buscarGruposPorNombre:', error);
            return new ResultadoOperacion(false, [], 'Error al buscar grupos');
        }
    }

    private generarSigla(nombre: string): string {
        // Generar sigla basada en las primeras letras de cada palabra
        const palabras = nombre.trim().split(/\s+/);
        if (palabras.length === 1) {
            // Si es una sola palabra, tomar las primeras 3 letras
            return palabras[0].substring(0, 3).toUpperCase();
        } else {
            // Si son múltiples palabras, tomar la primera letra de cada una
            return palabras.map(palabra => palabra.charAt(0).toUpperCase()).join('').substring(0, 5);
        }
    }
}