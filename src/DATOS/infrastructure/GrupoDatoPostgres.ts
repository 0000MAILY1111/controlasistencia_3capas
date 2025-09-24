import { Pool } from 'pg';
import { Grupo } from '../Grupo';
import { IGrupoDato } from './IGrupoDato';
import { ConexionPostgres } from '../ConexionPostgrees';

export class GrupoDatoPostgres implements IGrupoDato {
    private pool: Pool;

    constructor() {
        this.pool = ConexionPostgres.obtener();
    }

    async obtenerTodos(): Promise<Grupo[]> {
        try {
            const query = 'SELECT id, nombre FROM grupos ORDER BY nombre';
            const result = await this.pool.query(query);
            
            return result.rows.map(row => new Grupo(
                row.id,
                row.nombre
            ));
        } catch (error) {
            console.error('Error al obtener grupos:', error);
            throw new Error('Error al obtener los grupos de la base de datos');
        }
    }

    async obtenerPorId(id: number): Promise<Grupo | null> {
        try {
            const query = 'SELECT id, nombre FROM grupos WHERE id = $1';
            const result = await this.pool.query(query, [id]);
            
            if (result.rows.length === 0) {
                return null;
            }

            const row = result.rows[0];
            return new Grupo(
                row.id,
                row.nombre
            );
        } catch (error) {
            console.error('Error al obtener grupo por ID:', error);
            throw new Error('Error al obtener el grupo de la base de datos');
        }
    }

    async crear(grupo: Omit<Grupo, 'id'>): Promise<Grupo> {
        try {
            const query = `
                INSERT INTO grupos (nombre) 
                VALUES ($1) 
                RETURNING id, nombre
            `;
            const result = await this.pool.query(query, [grupo.nombre]);
            
            const row = result.rows[0];
            return new Grupo(
                row.id,
                row.nombre
            );
        } catch (error) {
            console.error('Error al crear grupo:', error);
            throw new Error('Error al crear el grupo en la base de datos');
        }
    }

    async actualizar(id: number, grupo: Partial<Omit<Grupo, 'id'>>): Promise<Grupo | null> {
        try {
            // Construir la consulta dinámicamente basada en los campos proporcionados
            const campos = [];
            const valores: any[] = [];
            let contador = 1;

            if (grupo.nombre !== undefined) {
                campos.push(`nombre = $${contador}`);
                valores.push(grupo.nombre);
                contador++;
            }

            if (campos.length === 0) {
                throw new Error('No se proporcionaron campos para actualizar');
            }

            valores.push(id);
            const query = `
                UPDATE grupos 
                SET ${campos.join(', ')}, updated_at = CURRENT_TIMESTAMP
                WHERE id = $${contador}
                RETURNING id, nombre
            `;

            const result = await this.pool.query(query, valores);
            
            if (result.rows.length === 0) {
                return null;
            }

            const row = result.rows[0];
            return new Grupo(
                row.id,
                row.nombre
            );
        } catch (error) {
            console.error('Error al actualizar grupo:', error);
            throw new Error('Error al actualizar el grupo en la base de datos');
        }
    }

    async eliminar(id: number): Promise<boolean> {
        try {
            const query = 'DELETE FROM grupos WHERE id = $1';
            const result = await this.pool.query(query, [id]);
            
            return result.rowCount !== null && result.rowCount > 0;
        } catch (error) {
            console.error('Error al eliminar grupo:', error);
            throw new Error('Error al eliminar el grupo de la base de datos');
        }
    }

    async obtenerPorNombre(nombre: string): Promise<Grupo | null> {
        try {
            const query = 'SELECT id, nombre FROM grupos WHERE nombre ILIKE $1';
            const result = await this.pool.query(query, [nombre]);
            
            if (result.rows.length === 0) {
                return null;
            }

            const row = result.rows[0];
            return new Grupo(
                row.id,
                row.nombre
            );
        } catch (error) {
            console.error('Error al obtener grupo por nombre:', error);
            throw new Error('Error al obtener el grupo de la base de datos');
        }
    }

    async existeGrupo(nombre: string): Promise<boolean> {
        try {
            const query = 'SELECT 1 FROM grupos WHERE nombre ILIKE $1 LIMIT 1';
            const result = await this.pool.query(query, [nombre]);
            
            return result.rows.length > 0;
        } catch (error) {
            console.error('Error al verificar existencia de grupo:', error);
            throw new Error('Error al verificar la existencia del grupo');
        }
    }
}