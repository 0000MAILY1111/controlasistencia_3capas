import mongoose from 'mongoose';
import * as dotenv from 'dotenv';

dotenv.config();

export class ConexionMongoDB {
    private static instancia: mongoose.Connection;

    static async conectar(): Promise<mongoose.Connection> {
        if (!this.instancia) {
            try {
                const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/control_asistencia';
                
                await mongoose.connect(mongoUri, {
                    // Opciones de conexión recomendadas
                });

                this.instancia = mongoose.connection;
                
                console.log('✅ Conexión exitosa a MongoDB');
                
                // Eventos de conexión
                this.instancia.on('error', (error) => {
                    console.error('❌ Error de conexión a MongoDB:', error);
                });

                this.instancia.on('disconnected', () => {
                    console.log('⚠️ Desconectado de MongoDB');
                });

                this.instancia.on('reconnected', () => {
                    console.log('🔄 Reconectado a MongoDB');
                });

            } catch (error) {
                console.error('❌ Error al conectar a MongoDB:', error);
                throw error;
            }
        }
        return this.instancia;
    }

    static async desconectar(): Promise<void> {
        if (this.instancia) {
            await mongoose.disconnect();
            console.log('🔌 Desconectado de MongoDB');
        }
    }

    static obtenerConexion(): mongoose.Connection {
        if (!this.instancia) {
            throw new Error('No hay conexión activa a MongoDB. Llama a conectar() primero.');
        }
        return this.instancia;
    }
}
