import { ConexionMongoDB } from './DATOS/ConexionMongoDB';
import { MateriaDatoMongoDB } from './DATOS/infrastructure/MateriaDatoMongoDB';

async function probarAPIMaterias() {
    console.log('🧪 Iniciando prueba de API de Materias...\n');

    try {
        // Probar conexión
        await ConexionMongoDB.conectar();
        console.log('✅ Conexión a MongoDB exitosa\n');

        // Probar operaciones CRUD de materias
        const materiaDato = new MateriaDatoMongoDB();

        // Crear materias de prueba
        console.log('📝 Creando materias de prueba...');
        
        const materia1 = await materiaDato.crear('Matemáticas Avanzadas');
        console.log('✅ Materia 1 creada:', materia1);

        const materia2 = await materiaDato.crear('Física Cuántica');
        console.log('✅ Materia 2 creada:', materia2);

        const materia3 = await materiaDato.crear('Historia Universal');
        console.log('✅ Materia 3 creada:', materia3);

        // Obtener todas las materias
        console.log('\n📋 Obteniendo todas las materias...');
        const todasLasMaterias = await materiaDato.obtenerTodos();
        console.log('✅ Materias encontradas:', todasLasMaterias.length);
        todasLasMaterias.forEach(materia => {
            console.log(`   - ${materia.nombre} (ID: ${materia.id})`);
        });

        // Obtener materia por ID
        console.log('\n🔍 Obteniendo materia por ID...');
        const materiaPorId = await materiaDato.obtenerPorId(materia1.id);
        console.log('✅ Materia encontrada:', materiaPorId);

        // Actualizar materia
        console.log('\n✏️ Actualizando materia...');
        const materiaActualizada = await materiaDato.actualizar(materia1.id, 'Matemáticas Superiores - Actualizada');
        console.log('✅ Materia actualizada:', materiaActualizada);

        // Limpiar datos de prueba
        console.log('\n🗑️ Limpiando datos de prueba...');
        await materiaDato.eliminar(materia1.id);
        await materiaDato.eliminar(materia2.id);
        await materiaDato.eliminar(materia3.id);
        console.log('✅ Datos de prueba eliminados');

        console.log('\n🎉 ¡Todas las pruebas de API de materias pasaron exitosamente!');

    } catch (error) {
        console.error('❌ Error durante las pruebas:', error);
    } finally {
        // Cerrar conexión
        await ConexionMongoDB.desconectar();
        console.log('\n🔌 Conexión cerrada');
        process.exit(0);
    }
}

// Ejecutar pruebas
probarAPIMaterias();
