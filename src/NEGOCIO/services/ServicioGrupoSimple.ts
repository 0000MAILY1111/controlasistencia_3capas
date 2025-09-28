import { Grupo } from '../../DATOS/Grupo';
import { ResultadoOperacion } from '../utils/ResultadoOperacion';

export class ServicioGrupoSimple {
    private grupos: Grupo[] = [
        new Grupo(1, 'Grupo A - Mañana', 'Estudiantes del turno matutino', 'GA-M'),
        new Grupo(2, 'Grupo B - Tarde', 'Estudiantes del turno vespertino', 'GB-T'),
        new Grupo(3, 'Grupo C - Nocturno', 'Estudiantes del turno nocturno', 'GC-N')
    ];
    private nextId = 4;

    async obtenerTodosLosGrupos(): Promise<ResultadoOperacion<Grupo[]>> {
        try {
            return new ResultadoOperacion(true, [...this.grupos], 'Grupos obtenidos exitosamente');
        } catch (error) {
            console.error('Error en ServicioGrupoSimple.obtenerTodosLosGrupos:', error);
            return new ResultadoOperacion(false, [], 'Error al obtener los grupos');
        }
    }

    async obtenerGrupoPorId(id: number): Promise<ResultadoOperacion<Grupo | null>> {
        try {
            if (!id || id <= 0) {
                return new ResultadoOperacion(false, null, 'ID de grupo inválido');
            }

            const grupo = this.grupos.find(g => g.id === id);
            if (!grupo) {
                return new ResultadoOperacion(false, null, 'Grupo no encontrado');
            }

            return new ResultadoOperacion(true, grupo, 'Grupo obtenido exitosamente');
        } catch (error) {
            console.error('Error en ServicioGrupoSimple.obtenerGrupoPorId:', error);
            return new ResultadoOperacion(false, null, 'Error al obtener el grupo');
        }
    }

    async crearGrupo(datosGrupo: { 
        nombre: string; 
        descripcion?: string; 
        sigla?: string; 
    }): Promise<ResultadoOperacion<Grupo>> {
        try {
            // Validaciones básicas
            if (!datosGrupo.nombre || datosGrupo.nombre.trim().length === 0) {
                return new ResultadoOperacion(false, null, 'El nombre del grupo es requerido');
            }

            if (datosGrupo.nombre.trim().length < 2) {
                return new ResultadoOperacion(false, null, 'El nombre del grupo debe tener al menos 2 caracteres');
            }

            if (datosGrupo.nombre.trim().length > 100) {
                return new ResultadoOperacion(false, null, 'El nombre del grupo no puede exceder 100 caracteres');
            }

            // Verificar duplicados por nombre
            const grupoExistente = this.grupos.find(g => 
                g.nombre.toLowerCase() === datosGrupo.nombre.trim().toLowerCase()
            );
            if (grupoExistente) {
                return new ResultadoOperacion(false, null, 'Ya existe un grupo con ese nombre');
            }

            // Verificar duplicados por sigla
            if (datosGrupo.sigla) {
                const grupoConMismaSigla = this.grupos.find(g => 
                    g.sigla.toLowerCase() === datosGrupo.sigla.trim().toLowerCase()
                );
                if (grupoConMismaSigla) {
                    return new ResultadoOperacion(false, null, 'Ya existe un grupo con esa sigla');
                }
            }

            // Crear el nuevo grupo
            const nuevoGrupo = new Grupo(
                this.nextId++,
                datosGrupo.nombre.trim(),
                datosGrupo.descripcion?.trim() || '',
                datosGrupo.sigla?.trim().toUpperCase() || this.generarSigla(datosGrupo.nombre.trim())
            );

            this.grupos.push(nuevoGrupo);

            return new ResultadoOperacion(true, nuevoGrupo, 'Grupo creado exitosamente');

        } catch (error) {
            console.error('Error en ServicioGrupoSimple.crearGrupo:', error);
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

            const grupoIndex = this.grupos.findIndex(g => g.id === id);
            if (grupoIndex === -1) {
                return new ResultadoOperacion(false, null, 'Grupo no encontrado');
            }

            const grupo = this.grupos[grupoIndex];

            // Validar nombre si se está actualizando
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

                // Verificar duplicados
                const grupoConMismoNombre = this.grupos.find(g => 
                    g.nombre.toLowerCase() === datosActualizacion.nombre!.trim().toLowerCase() && g.id !== id
                );
                if (grupoConMismoNombre) {
                    return new ResultadoOperacion(false, null, 'Ya existe otro grupo con ese nombre');
                }

                grupo.nombre = datosActualizacion.nombre.trim();
            }

            if (datosActualizacion.descripcion !== undefined) {
                grupo.descripcion = datosActualizacion.descripcion.trim();
            }

            if (datosActualizacion.sigla !== undefined) {
                if (datosActualizacion.sigla.trim().length > 10) {
                    return new ResultadoOperacion(false, null, 'La sigla no puede exceder 10 caracteres');
                }

                const siglaLimpia = datosActualizacion.sigla.trim().toUpperCase();
                
                // Verificar duplicados por sigla
                const grupoConMismaSigla = this.grupos.find(g => 
                    g.sigla.toLowerCase() === siglaLimpia.toLowerCase() && g.id !== id
                );
                if (grupoConMismaSigla) {
                    return new ResultadoOperacion(false, null, 'Ya existe otro grupo con esa sigla');
                }

                grupo.sigla = siglaLimpia;
            }

            return new ResultadoOperacion(true, grupo, 'Grupo actualizado exitosamente');
        } catch (error) {
            console.error('Error en ServicioGrupoSimple.actualizarGrupo:', error);
            return new ResultadoOperacion(false, null, 'Error al actualizar el grupo');
        }
    }

    async eliminarGrupo(id: number): Promise<ResultadoOperacion<boolean>> {
        try {
            if (!id || id <= 0) {
                return new ResultadoOperacion(false, false, 'ID de grupo inválido');
            }

            const grupoIndex = this.grupos.findIndex(g => g.id === id);
            if (grupoIndex === -1) {
                return new ResultadoOperacion(false, false, 'Grupo no encontrado');
            }

            this.grupos.splice(grupoIndex, 1);

            return new ResultadoOperacion(true, true, 'Grupo eliminado exitosamente');
        } catch (error) {
            console.error('Error en ServicioGrupoSimple.eliminarGrupo:', error);
            return new ResultadoOperacion(false, false, 'Error al eliminar el grupo');
        }
    }

    async buscarGruposPorNombre(nombre: string): Promise<ResultadoOperacion<Grupo[]>> {
        try {
            if (!nombre || nombre.trim().length === 0) {
                return new ResultadoOperacion(false, [], 'Nombre de búsqueda requerido');
            }

            const gruposFiltrados = this.grupos.filter(grupo => 
                grupo.nombre.toLowerCase().includes(nombre.trim().toLowerCase())
            );

            return new ResultadoOperacion(true, gruposFiltrados, 'Búsqueda completada exitosamente');
        } catch (error) {
            console.error('Error en ServicioGrupoSimple.buscarGruposPorNombre:', error);
            return new ResultadoOperacion(false, [], 'Error al buscar grupos');
        }
    }

    private generarSigla(nombre: string): string {
        const palabras = nombre.trim().split(/\s+/);
        if (palabras.length === 1) {
            return palabras[0].substring(0, 3).toUpperCase();
        } else {
            return palabras.map(palabra => palabra.charAt(0).toUpperCase()).join('').substring(0, 5);
        }
    }
}