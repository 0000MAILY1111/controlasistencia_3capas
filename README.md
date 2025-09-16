# 🎓 Sistema de Control de Asistencia QR

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-green.svg)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.1-blue.svg)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15%2B-blue.svg)](https://www.postgresql.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.18-lightgrey.svg)](https://expressjs.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> Sistema moderno de control de asistencia universitaria mediante códigos QR, desarrollado con **arquitectura de 3 capas** para garantizar escalabilidad, mantenibilidad y separación de responsabilidades.

## 📋 Tabla de Contenidos

- [🎯 Características](#-características)
- [🏗️ Arquitectura](#️-arquitectura)
- [🛠️ Tecnologías](#️-tecnologías)
- [📁 Estructura del Proyecto](#-estructura-del-proyecto)
- [🚀 Instalación](#-instalación)
- [⚙️ Configuración](#️-configuración)
- [🎮 Uso](#-uso)
- [📊 API Endpoints](#-api-endpoints)
- [🧪 Testing](#-testing)
- [🤝 Contribución](#-contribución)
- [📝 Licencia](#-licencia)

## 🎯 Características

### Funcionalidades Principales
- ✅ **Control de Asistencia por QR**: Generación y escaneo automático de códigos QR
- ✅ **Gestión de Materias**: CRUD completo de materias académicas
- ✅ **Administración de Docentes**: Registro y control de profesores
- ✅ **Registro de Estudiantes**: Gestión completa del alumnado
- ✅ **Programación de Clases**: Calendario académico integrado
- ✅ **Reportes de Asistencia**: Estadísticas y análisis detallado
- ✅ **Autenticación JWT**: Sistema de login seguro
- ✅ **API RESTful**: Endpoints documentados y versionados

### Características Técnicas
- 🏗️ **Arquitectura de 3 Capas**: Separación clara de responsabilidades
- 🔒 **Seguridad Robusta**: Encriptación BCrypt, Headers de seguridad
- 📱 **Responsive Design**: Interface adaptable a dispositivos
- 🚀 **Alto Rendimiento**: Pool de conexiones optimizado
- 📊 **Logging Avanzado**: Monitoreo y trazabilidad completa
- 🔄 **Transacciones ACID**: Consistencia de datos garantizada

## 🏗️ Arquitectura

Este proyecto implementa una **arquitectura de 3 capas** (Three-Tier Architecture) que separa claramente las responsabilidades y facilita el mantenimiento, testing y escalabilidad del sistema.

```mermaid
graph TB
    subgraph "🖥️ CAPA DE PRESENTACIÓN"
        A[Rutas HTML] --> B[APIs REST]
        B --> C[Middleware]
        C --> D[Controladores]
        D --> E[Validación de Datos]
    end
    
    subgraph "⚡ CAPA DE NEGOCIO"
        F[Servicios de Dominio] --> G[Lógica de Negocio]
        G --> H[Validaciones de Negocio]
        H --> I[Excepciones Personalizadas]
    end
    
    subgraph "🗄️ CAPA DE DATOS"
        J[Repositorios] --> K[Modelos de Datos]
        K --> L[Pool de Conexiones]
        L --> M[(PostgreSQL)]
    end
    
    E --> F
    I --> J
```

### 📂 Capa de Presentación
Maneja la **interfaz de usuario** y la **comunicación HTTP**:
- **Rutas**: Configuración de endpoints REST y vistas HTML
- **Controladores**: Procesamiento de requests y responses
- **Middleware**: Autenticación, validación, logging y manejo de errores
- **DTOs**: Objetos de transferencia de datos

### ⚡ Capa de Negocio
Contiene toda la **lógica empresarial** del sistema:
- **Servicios**: Casos de uso y reglas de negocio
- **Validadores**: Validación de reglas empresariales
- **Excepciones**: Manejo especializado de errores de dominio
- **Utilidades**: Funciones auxiliares del negocio

### 🗄️ Capa de Datos
Gestiona el **acceso y persistencia** de información:
- **Repositorios**: Abstracción del acceso a datos
- **Modelos**: Entidades del dominio
- **Migraciones**: Versionado de base de datos
- **Configuración DB**: Conexiones y transacciones

## 🛠️ Tecnologías

### Backend
- **[Node.js](https://nodejs.org/)** `v18+` - Runtime de JavaScript
- **[TypeScript](https://www.typescriptlang.org/)** `v5.1` - Superset tipado de JavaScript
- **[Express.js](https://expressjs.com/)** `v4.18` - Framework web minimalista
- **[PostgreSQL](https://www.postgresql.org/)** `v15+` - Base de datos relacional
- **[JWT](https://jwt.io/)** - Autenticación stateless
- **[BCrypt](https://github.com/kelektiv/node.bcrypt.js)** - Encriptación de passwords

### Librerías Principales
- **[pg](https://node-postgres.com/)** - Driver PostgreSQL para Node.js
- **[QRCode](https://github.com/soldair/node-qrcode)** - Generación de códigos QR
- **[Joi](https://joi.dev/)** - Validación de esquemas
- **[Helmet](https://helmetjs.github.io/)** - Seguridad HTTP headers
- **[Morgan](https://github.com/expressjs/morgan)** - Logger HTTP
- **[Compression](https://github.com/expressjs/compression)** - Compresión GZIP

### Herramientas de Desarrollo
- **[Nodemon](https://nodemon.io/)** - Auto-reload en desarrollo
- **[Jest](https://jestjs.io/)** - Framework de testing
- **[Supertest](https://github.com/visionmedia/supertest)** - Testing de APIs
- **[ESLint](https://eslint.org/)** - Linting de código
- **[Prettier](https://prettier.io/)** - Formateo de código

## 📁 Estructura del Proyecto

```
sistema-asistencia-qr/
├── 📄 server.ts                     # 🚀 Punto de entrada
├── 📁 src/
│   ├── 📁 config/                   # ⚙️ Configuraciones globales
│   │   ├── ServidorAplicacion.ts    # Configuración del servidor
│   │   ├── ConfiguradorDependencias.ts # Inyección de dependencias
│   │   └── corsConfig.ts            # Configuración CORS
│   │
│   ├── 📁 datos/                    # 🗄️ CAPA DE DATOS
│   │   ├── 📁 config/
│   │   │   └── ConexionBaseDatos.ts # Singleton PostgreSQL
│   │   ├── 📁 models/               # Modelos de entidades
│   │   │   ├── BaseEntity.ts        # Clase base
│   │   │   ├── Materia.ts          # Modelo Materia
│   │   │   ├── Docente.ts          # Modelo Docente
│   │   │   ├── Estudiante.ts       # Modelo Estudiante
│   │   │   ├── Clase.ts            # Modelo Clase
│   │   │   └── Asistencia.ts       # Modelo Asistencia
│   │   ├── 📁 repositories/         # Patrón Repository
│   │   │   ├── IRepositorioBase.ts  # Interface base
│   │   │   └── RepositorioMateria.ts # Implementación
│   │   ├── 📁 migrations/           # Migraciones de BD
│   │   └── 📁 seeders/              # Datos iniciales
│   │
│   ├── 📁 negocio/                  # ⚡ CAPA DE NEGOCIO
│   │   ├── 📁 services/             # Servicios de dominio
│   │   │   ├── ServicioMateria.ts   # Lógica de materias
│   │   │   ├── ServicioAsistencia.ts # Lógica de asistencia
│   │   │   └── ServicioAutenticacion.ts # Autenticación
│   │   ├── 📁 controllers/          # Controladores
│   │   │   ├── ControladorMateria.ts
│   │   │   └── ControladorAsistencia.ts
│   │   ├── 📁 validators/           # Validadores de negocio
│   │   ├── 📁 exceptions/           # Excepciones personalizadas
│   │   └── 📁 utils/                # Utilidades
│   │
│   └── 📁 presentacion/             # 🖥️ CAPA DE PRESENTACIÓN
│       ├── 📁 routes/               # Rutas HTTP
│       │   ├── ConfiguradorRutas.ts # Configurador principal
│       │   ├── 📁 api/              # APIs REST
│       │   └── 📁 views/            # Rutas de vistas
│       ├── 📁 middleware/           # Middleware HTTP
│       │   ├── ManejadorErrores.ts  # Manejo de errores
│       │   ├── Autenticacion.ts     # Middleware JWT
│       │   └── RateLimiting.ts      # Limitador de requests
│       ├── 📁 views/                # Archivos HTML
│       │   ├── 📁 materias/
│       │   ├── 📁 asistencia/
│       │   └── 📁 reportes/
│       └── 📁 resources/            # Assets estáticos
│           ├── 📁 css/
│           ├── 📁 js/
│           └── 📁 images/
│
├── 📁 tests/                        # 🧪 Tests
│   ├── 📁 unit/                     # Tests unitarios
│   ├── 📁 integration/              # Tests de integración
│   └── 📁 e2e/                      # Tests end-to-end
│
├── 📁 docs/                         # 📚 Documentación
├── 📁 logs/                         # 📝 Logs del sistema
├── 📄 package.json                  # Dependencias npm
├── 📄 tsconfig.json                 # Configuración TypeScript
├── 📄 .env.example                  # Variables de entorno
├── 📄 .gitignore                    # Archivos ignorados por Git
└── 📄 README.md                     # Este archivo
```

## 🚀 Instalación

### Prerrequisitos
- **Node.js** v18 o superior
- **PostgreSQL** v15 o superior
- **npm** v9 o superior
- **Git**

### 1. Clonar el Repositorio
```bash
git clone https://github.com/0000MAILY1111/controlasistencia_3capas
cd sistema-asistencia-qr
```

### 2. Instalar Dependencias
```bash
# Dependencias de producción
npm install express dotenv cors pg bcryptjs jsonwebtoken uuid qrcode moment helmet compression morgan express-rate-limit joi

# Dependencias de desarrollo
npm install -D typescript @types/node @types/express @types/cors @types/pg @types/bcryptjs @types/jsonwebtoken @types/uuid @types/qrcode @types/compression @types/morgan nodemon ts-node concurrently jest @types/jest supertest @types/supertest rimraf
```

### 3. Configurar Base de Datos
```bash
# Crear base de datos PostgreSQL
sudo -u postgres psql
CREATE DATABASE sistema_asistencia_qr;
CREATE USER qr_user WITH ENCRYPTED PASSWORD 'tu_password';
GRANT ALL PRIVILEGES ON DATABASE sistema_asistencia_qr TO qr_user;
\q
```

### 4. Configurar Variables de Entorno
```bash
cp .env.example .env
# Editar .env con tus configuraciones
```

## ⚙️ Configuración

### Archivo `.env`
```env
# Servidor
NODE_ENV=development
PORT=4000

# Base de Datos PostgreSQL
DB_HOST=localhost
DB_PORT=5432
DB_NAME=sistema_asistencia_qr
DB_USER=qr_user
DB_PASSWORD=tu_password_seguro

# Autenticación JWT
JWT_SECRET=tu_jwt_secret_super_seguro_de_al_menos_32_caracteres
JWT_EXPIRES_IN=24h

# Códigos QR
QR_EXPIRATION_MINUTES=15

# CORS
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:4000

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### Scripts Disponibles

```bash
# 🚀 Desarrollo (con auto-reload)
npm run dev

# 🏗️ Compilar TypeScript
npm run build

# ▶️ Ejecutar en producción
npm run start

# 🧪 Ejecutar tests
npm run test
npm run test:coverage

# 🗄️ Migraciones de base de datos
npm run db:migrate
npm run db:seed

# 🧹 Limpiar archivos compilados
npm run clean
```

## 🎮 Uso

### 1. Iniciar en Modo Desarrollo
```bash
npm run dev
```
El servidor estará disponible en `http://localhost:4000`

### 2. Acceder al Sistema
- **Panel Principal**: `http://localhost:4000`
- **API Documentation**: `http://localhost:4000/api/v1/salud`
- **Login**: `http://localhost:4000/login`

### 3. Flujo de Trabajo Típico

1. **Registrar Docente**: Crear perfil del profesor
2. **Crear Materia**: Definir materia académica
3. **Programar Clase**: Agendar sesión con fecha/hora
4. **Generar QR**: El sistema genera código QR automáticamente
5. **Registrar Asistencia**: Estudiantes escanean QR
6. **Ver Reportes**: Análisis de asistencia por clase/estudiante

## 📊 API Endpoints

### 🔐 Autenticación
```http
POST   /api/v1/auth/login          # Iniciar sesión
POST   /api/v1/auth/logout         # Cerrar sesión
POST   /api/v1/auth/refresh        # Renovar token
```

### 📚 Materias
```http
GET    /api/v1/materias            # Listar materias
POST   /api/v1/materias            # Crear materia
GET    /api/v1/materias/:id        # Obtener materia
PUT    /api/v1/materias/:id        # Actualizar materia
DELETE /api/v1/materias/:id        # Eliminar materia
```

### 👨‍🏫 Docentes
```http
GET    /api/v1/docentes            # Listar docentes
POST   /api/v1/docentes            # Crear docente
GET    /api/v1/docentes/:id        # Obtener docente
PUT    /api/v1/docentes/:id        # Actualizar docente
DELETE /api/v1/docentes/:id        # Eliminar docente
```

### 🎓 Estudiantes
```http
GET    /api/v1/estudiantes         # Listar estudiantes
POST   /api/v1/estudiantes         # Crear estudiante
GET    /api/v1/estudiantes/:id     # Obtener estudiante
PUT    /api/v1/estudiantes/:id     # Actualizar estudiante
DELETE /api/v1/estudiantes/:id     # Eliminar estudiante
```

### 📅 Clases
```http
GET    /api/v1/clases              # Listar clases
POST   /api/v1/clases              # Crear clase
GET    /api/v1/clases/:id          # Obtener clase
PUT    /api/v1/clases/:id          # Actualizar clase
DELETE /api/v1/clases/:id          # Eliminar clase
POST   /api/v1/clases/:id/generar-qr # Generar código QR
```

### ✅ Asistencia
```http
GET    /api/v1/asistencia          # Listar asistencias
POST   /api/v1/asistencia/qr       # Registrar por QR
GET    /api/v1/asistencia/clase/:id # Asistencia por clase
GET    /api/v1/asistencia/estadisticas/:id # Estadísticas
```

### 📊 Reportes
```http
GET    /api/v1/reportes/asistencia/clase/:id    # Reporte por clase
GET    /api/v1/reportes/asistencia/estudiante/:id # Reporte por estudiante
GET    /api/v1/reportes/asistencia/periodo      # Reporte por período
```

## 🧪 Testing

### Ejecutar Tests
```bash
# Tests unitarios
npm run test

# Tests con coverage
npm run test:coverage

# Tests en modo watch
npm run test:watch

# Tests de integración
npm run test:integration
```

### Estructura de Testing
```
tests/
├── unit/                    # Tests unitarios
│   ├── services/           # Tests de servicios
│   ├── repositories/       # Tests de repositorios
│   └── controllers/        # Tests de controladores
├── integration/            # Tests de integración
│   ├── api/               # Tests de endpoints
│   └── database/          # Tests de base de datos
└── e2e/                   # Tests end-to-end
    └── scenarios/         # Escenarios completos
```

### Ejemplo de Test
```typescript
describe('ServicioMateria', () => {
  test('debería crear una materia válida', async () => {
    const resultado = await servicioMateria.crearMateria(
      'Programación Web',
      4
    );
    
    expect(resultado.fueExitoso).toBe(true);
    expect(resultado.datos?.nombreMateria).toBe('Programación Web');
  });
});
```

## 🤝 Contribución

¡Las contribuciones son bienvenidas! Por favor sigue estos pasos:

### 1. Fork del Proyecto
```bash
git clone https://github.com/0000MAILY1111/controlasistencia_3capas
```

### 2. Crear Rama de Feature
```bash
git checkout -b feature/nueva-funcionalidad
```

### 3. Commit de Cambios
```bash
git commit -m "feat: agregar nueva funcionalidad de reportes"
```

### 4. Push a la Rama
```bash
git push origin feature/nueva-funcionalidad
```

### 5. Abrir Pull Request

### Estándares de Código
- Usar **TypeScript** estricto
- Seguir principios **SOLID**
- Mantener **cobertura de tests > 80%**
- Documentar funciones públicas
- Usar **conventional commits**

### Tipos de Commits
- `feat:` Nueva funcionalidad
- `fix:` Corrección de bug
- `docs:` Documentación
- `style:` Formateo de código
- `refactor:` Refactorización
- `test:` Tests
- `chore:` Tareas de mantenimiento

## 📈 Roadmap

### Versión 2.0 (Próxima)
- [ ] 📱 API GraphQL
- [ ] 🔄 Sincronización offline
- [ ] 📊 Dashboard analítico avanzado
- [ ] 🔔 Notificaciones push
- [ ] 📧 Envío de reportes por email
- [ ] 🌍 Internacionalización (i18n)

### Versión 2.5 (Futuro)
- [ ] 🤖 Integración con IA para detección de patrones
- [ ] 📹 Reconocimiento facial
- [ ] 🏢 Multi-tenancy
- [ ] ☁️ Deploy automático con Docker
- [ ] 📱 App móvil React Native

## 🐛 Reporte de Bugs

Para reportar bugs, usa el [sistema de issues](https://github.com/0000MAILY1111/controlasistencia_3capas) con la siguiente información:

- **Descripción detallada** del problema
- **Pasos para reproducir** el error
- **Comportamiento esperado** vs **comportamiento actual**
- **Capturas de pantalla** si aplica
- **Información del entorno** (OS, Node.js version, etc.)

## 💻 Equipo de Desarrollo

### Arquitectura y Backend
- **Desarrollador Principal** - [0000MAILY1111]
- **Arquitecto de Software** - Diseño de 3 capas

### Tecnologías y Stack
- **Backend**: Node.js + TypeScript + Express.js
- **Base de Datos**: PostgreSQL
- **Arquitectura**: 3 Capas (Presentación, Negocio, Datos)
- **Testing**: Jest + Supertest
- **DevOps**: Docker + CI/CD

## 📞 Soporte

¿Necesitas ayuda? Contáctanos:

- 🐛 **Issues**: [GitHub Issues](https://github.com/0000MAILY1111/controlasistencia_3capass)
- 📚 **Documentación**: [Yo soy la documentacion ;v]
(disponible en modelado UML2.5 formato APA7)
## 📝 Licencia

Este proyecto está bajo la licencia **MIT**. Ver el archivo [LICENSE](LICENSE) para más detalles.

```
MIT License

Copyright (c) 2024 Sistema Asistencia QR

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software...
```

---



**⭐ Si este proyecto te fue útil, considera darle una estrella en GitHub ⭐**

**Desarrollado con ❤️ y ☕ usando Arquitectura de 3 Capas**

[⬆ Volver al inicio](#-sistema-de-control-de-asistencia-qr)

"# controlasistencia_3capas" 
