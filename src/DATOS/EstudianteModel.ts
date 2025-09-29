import mongoose, { Schema, Document } from 'mongoose';

// Interface para TypeScript
export interface IEstudianteDocument extends Document {
    registro: number;
    apellido_paterno: string;
    apellido_materno: string;
    nombre: string;
    email?: string;
    telefono?: string;
    grupo?: string;
    createdAt?: Date;
    updatedAt?: Date;
}

// Schema de Mongoose
const EstudianteSchema: Schema = new Schema({
    registro: {
        type: Number,
        required: [true, 'El número de registro es requerido'],
        unique: true,
        min: [1, 'El registro debe ser un número positivo']
    },
    apellido_paterno: {
        type: String,
        required: [true, 'El apellido paterno es requerido'],
        trim: true,
        maxlength: [50, 'El apellido paterno no puede exceder 50 caracteres']
    },
    apellido_materno: {
        type: String,
        required: [true, 'El apellido materno es requerido'],
        trim: true,
        maxlength: [50, 'El apellido materno no puede exceder 50 caracteres']
    },
    nombre: {
        type: String,
        required: [true, 'El nombre es requerido'],
        trim: true,
        maxlength: [50, 'El nombre no puede exceder 50 caracteres']
    },
    email: {
        type: String,
        trim: true,
        lowercase: true,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Email no válido']
    },
    telefono: {
        type: String,
        trim: true,
        maxlength: [15, 'El teléfono no puede exceder 15 caracteres']
    },
    grupo: {
        type: String,
        enum: ['1', '2', '3'],
        default: '1'
    }
}, {
    timestamps: true,
    collection: 'estudiantes'
});

// Índices para optimizar consultas
EstudianteSchema.index({ registro: 1 });
EstudianteSchema.index({ apellido_paterno: 1, apellido_materno: 1, nombre: 1 });

// Modelo de Mongoose
export const EstudianteModel = mongoose.model<IEstudianteDocument>('Estudiante', EstudianteSchema);
