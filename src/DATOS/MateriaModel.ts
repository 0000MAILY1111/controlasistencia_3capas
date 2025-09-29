import mongoose, { Schema, Document } from 'mongoose';

// Interface para TypeScript
export interface IMateriaDocument extends Document {
    nombre: string;
    createdAt?: Date;
    updatedAt?: Date;
}

// Schema de Mongoose
const MateriaSchema: Schema = new Schema({
    nombre: {
        type: String,
        required: [true, 'El nombre de la materia es requerido'],
        trim: true,
        maxlength: [100, 'El nombre no puede exceder 100 caracteres']
    }
}, {
    timestamps: true, // Agrega createdAt y updatedAt automáticamente
    collection: 'materias'
});

// Índices para optimizar consultas
MateriaSchema.index({ nombre: 1 });

// Modelo de Mongoose
export const MateriaModel = mongoose.model<IMateriaDocument>('Materia', MateriaSchema);
