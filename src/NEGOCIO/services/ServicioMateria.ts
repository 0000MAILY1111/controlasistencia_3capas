import { Materia } from '../../DATOS/Materia';
import { IMateriaDato } from '../../DATOS/infrastructure/IMateriaDato';
import { MateriaDatoPostgres } from '../../DATOS/infrastructure/MateriaDatoPostgres';
import { ResultadoOperacion } from '../utils/ResultadoOperacion';

export class ServicioMateria {
    private materiaDato: IMateriaDato;

    constructor() {
        this.materiaDato = new MateriaDatoPostgres();
    }

    async obtenerTodasLasMaterias(): Promise<ResultadoOperacion<Materia[]>> {
        try {
            const materias = await this.materiaDato.obtenerTodos();
            return new ResultadoOperacion(true, materias, 'Materias obtenidas exitosamente');
        } catch (error) {
            console.error('Error en ServicioMateria.obtenerTodasLasMaterias:', error);
            return new ResultadoOperacion(false, [], 'Error al obtener las materias');
        }
    }

    async obtenerMateriaPorId(id: number): Promise<ResultadoOperacion<Materia | null>> {
        try {
            if (!id || id <= 0) {
                return new ResultadoOperacion(false, null, 'ID de materia inválido');
            }

            const materia = await this.materiaDato.obtenerPorId(id);
            if (!materia) {
                return new ResultadoOperacion(false, null, 'Materia no encontrada');
            }

            return new ResultadoOperacion(true, materia, 'Materia obtenida exitosamente');
        } catch (error) {
            console.error('Error en ServicioMateria.obtenerMateriaPorId:', error);
            return new ResultadoOperacion(false, null, 'Error al obtener la materia');
        }
    }

    async crearMateria(datosMateria: { 
        nombre: string; 
        descripcion?: string; 
        creditos: number; 
        grupoId: number; 
    }): Promise<ResultadoOperacion<Materia>> {
        try {
            // Validaciones básicas
            if (!datosMateria.nombre || datosMateria.nombre.trim().length === 0) {
                return new ResultadoOperacion(false, null, 'El nombre de la materia es requerido');
            }

            if (datosMateria.nombre.trim().length < 2) {
                return new ResultadoOperacion(false, null, 'El nombre de la materia debe tener al menos 2 caracteres');
            }

            if (datosMateria.nombre.trim().length > 100) {
                return new ResultadoOperacion(false, null, 'El nombre de la materia no puede exceder 100 caracteres');
            }

            if (!datosMateria.creditos || datosMateria.creditos <= 0) {
                return new ResultadoOperacion(false, null, 'Los créditos deben ser un número mayor a 0');
            }

            if (datosMateria.creditos > 10) {
                return new ResultadoOperacion(false, null, 'Los créditos no pueden ser mayores a 10');
            }

            if (!datosMateria.grupoId || datosMateria.grupoId <= 0) {
                return new ResultadoOperacion(false, null, 'El ID del grupo es requerido');
            }

            // Verificar si ya existe una materia con el mismo nombre en el mismo grupo
            const materiasExistentes = await this.materiaDato.obtenerTodos();
            const materiaExistente = materiasExistentes.find(m => 
                m.nombre.toLowerCase() === datosMateria.nombre.trim().toLowerCase() &&
                m.grupoId === datosMateria.grupoId
            );

            if (materiaExistente) {
                return new ResultadoOperacion(false, null, 'Ya existe una materia con ese nombre en el grupo seleccionado');
            }

            // Crear la materia
            const nuevaMateria = await this.materiaDato.crear({
                nombre: datosMateria.nombre.trim(),
                descripcion: datosMateria.descripcion?.trim() || '',
                creditos: datosMateria.creditos,
                grupoId: datosMateria.grupoId
            });

            return new ResultadoOperacion(true, nuevaMateria, 'Materia creada exitosamente');
        } catch (error) {
            console.error('Error en ServicioMateria.crearMateria:', error);
            return new ResultadoOperacion(false, null, 'Error al crear la materia');
        }
    }

    async actualizarMateria(id: number, datosActualizacion: { 
        nombre?: string; 
        descripcion?: string; 
        creditos?: number; 
        grupoId?: number; 
    }): Promise<ResultadoOperacion<Materia | null>> {
        try {
            // Validar ID
            if (!id || id <= 0) {
                return new ResultadoOperacion(false, null, 'ID de materia inválido');
            }

            // Verificar que la materia existe
            const materiaExistente = await this.materiaDato.obtenerPorId(id);
            if (!materiaExistente) {
                return new ResultadoOperacion(false, null, 'Materia no encontrada');
            }

            // Validar datos de actualización
            if (datosActualizacion.nombre !== undefined) {
                if (!datosActualizacion.nombre || datosActualizacion.nombre.trim().length === 0) {
                    return new ResultadoOperacion(false, null, 'El nombre de la materia es requerido');
                }

                if (datosActualizacion.nombre.trim().length < 2) {
                    return new ResultadoOperacion(false, null, 'El nombre de la materia debe tener al menos 2 caracteres');
                }

                if (datosActualizacion.nombre.trim().length > 100) {
                    return new ResultadoOperacion(false, null, 'El nombre de la materia no puede exceder 100 caracteres');
                }

                datosActualizacion.nombre = datosActualizacion.nombre.trim();
            }

            if (datosActualizacion.creditos !== undefined) {
                if (datosActualizacion.creditos <= 0) {
                    return new ResultadoOperacion(false, null, 'Los créditos deben ser un número mayor a 0');
                }

                if (datosActualizacion.creditos > 10) {
                    return new ResultadoOperacion(false, null, 'Los créditos no pueden ser mayores a 10');
                }
            }

            if (datosActualizacion.grupoId !== undefined && datosActualizacion.grupoId <= 0) {
                return new ResultadoOperacion(false, null, 'El ID del grupo debe ser válido');
            }

            if (datosActualizacion.descripcion !== undefined) {
                datosActualizacion.descripcion = datosActualizacion.descripcion.trim();
            }

            // Verificar duplicados si se está cambiando el nombre o grupo
            if (datosActualizacion.nombre || datosActualizacion.grupoId) {
                const nombreFinal = datosActualizacion.nombre || materiaExistente.nombre;
                const grupoFinal = datosActualizacion.grupoId || materiaExistente.grupoId;

                const materiasExistentes = await this.materiaDato.obtenerTodos();
                const materiaConMismoNombre = materiasExistentes.find(m => 
                    m.nombre.toLowerCase() === nombreFinal.toLowerCase() &&
                    m.grupoId === grupoFinal &&
                    m.id !== id
                );

                if (materiaConMismoNombre) {
                    return new ResultadoOperacion(false, null, 'Ya existe otra materia con ese nombre en el grupo seleccionado');
                }
            }

            // Actualizar la materia
            const materiaActualizada = await this.materiaDato.actualizar(id, datosActualizacion);
            if (!materiaActualizada) {
                return new ResultadoOperacion(false, null, 'No se pudo actualizar la materia');
            }

            return new ResultadoOperacion(true, materiaActualizada, 'Materia actualizada exitosamente');
        } catch (error) {
            console.error('Error en ServicioMateria.actualizarMateria:', error);
            return new ResultadoOperacion(false, null, 'Error al actualizar la materia');
        }
    }

    async eliminarMateria(id: number): Promise<ResultadoOperacion<boolean>> {
        try {
            // Validar ID
            if (!id || id <= 0) {
                return new ResultadoOperacion(false, false, 'ID de materia inválido');
            }

            // Verificar que la materia exists
            const materiaExistente = await this.materiaDato.obtenerPorId(id);
            if (!materiaExistente) {
                return new ResultadoOperacion(false, false, 'Materia no encontrada');
            }

            // TODO: Verificar si la materia tiene clases asociadas
            // Esto dependerá de cómo esté estructurada tu base de datos

            // Eliminar la materia
            const eliminado = await this.materiaDato.eliminar(id);
            if (!eliminado) {
                return new ResultadoOperacion(false, false, 'No se pudo eliminar la materia');
            }

            return new ResultadoOperacion(true, true, 'Materia eliminada exitosamente');
        } catch (error) {
            console.error('Error en ServicioMateria.eliminarMateria:', error);
            return new ResultadoOperacion(false, false, 'Error al eliminar la materia');
        }
    }

    async obtenerMateriasPorGrupo(grupoId: number): Promise<ResultadoOperacion<Materia[]>> {
        try {
            if (!grupoId || grupoId <= 0) {
                return new ResultadoOperacion(false, [], 'ID de grupo inválido');
            }

            // Para esta implementación básica, obtenemos todas las materias y filtramos
            // En una implementación más avanzada, esto se haría en la base de datos
            const todasLasMaterias = await this.materiaDato.obtenerTodos();
            const materiasFiltradas = todasLasMaterias.filter(materia => 
                materia.grupoId === grupoId
            );

            return new ResultadoOperacion(true, materiasFiltradas, 'Materias obtenidas exitosamente');
        } catch (error) {
            console.error('Error en ServicioMateria.obtenerMateriasPorGrupo:', error);
            return new ResultadoOperacion(false, [], 'Error al obtener las materias del grupo');
        }
    }

    async buscarMateriasPorNombre(nombre: string): Promise<ResultadoOperacion<Materia[]>> {
        try {
            if (!nombre || nombre.trim().length === 0) {
                return new ResultadoOperacion(false, [], 'Nombre de búsqueda requerido');
            }

            // Para esta implementación básica, obtenemos todas las materias y filtramos
            // En una implementación más avanzada, esto se haría en la base de datos
            const todasLasMaterias = await this.materiaDato.obtenerTodos();
            const materiasFiltradas = todasLasMaterias.filter(materia => 
                materia.nombre.toLowerCase().includes(nombre.trim().toLowerCase())
            );

            return new ResultadoOperacion(true, materiasFiltradas, 'Búsqueda completada exitosamente');
        } catch (error) {
            console.error('Error en ServicioMateria.buscarMateriasPorNombre:', error);
            return new ResultadoOperacion(false, [], 'Error al buscar materias');
        }
    }
}