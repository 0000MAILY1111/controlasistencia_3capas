import { Pool, PoolClient, PoolConfig } from 'pg';

export class ConexionBaseDatos {
    private static instancia: ConexionBaseDatos;
    private pool: Pool;
    private configuracion: PoolConfig;
    private estaConectado: boolean = false;

    private constructor() {
        this.configuracion = {
            host: process.env.DB_HOST || 'localhost',
            port: parseInt(process.env.DB_PORT || '5432'),
            database: process.env.DB_NAME || 'sistema_asistencia_qr',
            user: process.env.DB_USER || 'postgres',
            password: process.env.DB_PASSWORD || '',
            max: 20, // máximo número de conexiones
            idleTimeoutMillis: 30000,
            connectionTimeoutMillis: 3000,
        };

        this.pool = new Pool(this.configuracion);
        this.configurarEventos();
    }

    public static obtenerInstancia(): ConexionBaseDatos {
        if (!ConexionBaseDatos.instancia) {
            ConexionBaseDatos.instancia = new ConexionBaseDatos();
        }
        return ConexionBaseDatos.instancia;
    }

    private configurarEventos(): void {
        this.pool.on('connect', (cliente) => {
            console.log(`🔗 Nueva conexión PostgreSQL - PID: ${cliente.processID}`);
        });

        this.pool.on('error', (error, cliente) => {
            console.error('❌ Error en pool de conexiones:', error);
            if (cliente) {
                console.error(`Cliente afectado - PID: ${cliente.processID}`);
            }
        });

        this.pool.on('remove', (cliente) => {
            console.log(`🔌 Conexión removida - PID: ${cliente.processID}`);
        });
    }

    public async conectar(): Promise<void> {
        try {
            const cliente = await this.pool.connect();
            const resultado = await cliente.query('SELECT NOW(), version()');
            cliente.release();
            
            this.estaConectado = true;
            console.log('✅ PostgreSQL conectado correctamente');
            console.log(`🕐 Tiempo servidor: ${resultado.rows[0].now}`);
            console.log(`📊 Info: ${resultado.rows[0].version.split(' ')[0]} ${resultado.rows[0].version.split(' ')[1]}`);
        } catch (error) {
            console.error('❌ Error al conectar PostgreSQL:', error);
            throw new Error(`Conexión fallida: ${error.message}`);
        }
    }

    public async ejecutarConsulta<T = any>(
        consulta: string,
        parametros: any[] = []
    ): Promise<T[]> {
        if (!this.estaConectado) {
            await this.conectar();
        }

        const cliente = await this.pool.connect();
        try {
            const inicio = Date.now();
            const resultado = await cliente.query(consulta, parametros);
            const duracion = Date.now() - inicio;
            
            if (duracion > 1000) {
                console.warn(`⚠️ Consulta lenta (${duracion}ms): ${consulta.substring(0, 100)}...`);
            }
            
            return resultado.rows;
        } finally {
            cliente.release();
        }
    }

    public async ejecutarTransaccion<T>(
        operaciones: (cliente: PoolClient) => Promise<T>
    ): Promise<T> {
        const cliente = await this.pool.connect();
        try {
            await cliente.query('BEGIN');
            const resultado = await operaciones(cliente);
            await cliente.query('COMMIT');
            return resultado;
        } catch (error) {
            await cliente.query('ROLLBACK');
            throw error;
        } finally {
            cliente.release();
        }
    }

    public async cerrarConexion(): Promise<void> {
        if (this.pool) {
            await this.pool.end();
            this.estaConectado = false;
            console.log('🔐 Pool de conexiones PostgreSQL cerrado');
        }
    }

    public obtenerEstadisticas(): any {
        return {
            totalCount: this.pool.totalCount,
            idleCount: this.pool.idleCount,
            waitingCount: this.pool.waitingCount,
            estaConectado: this.estaConectado
        };
    }
}