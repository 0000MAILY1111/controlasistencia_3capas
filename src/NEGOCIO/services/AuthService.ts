// AuthService.ts
export class AuthService {
  private authRepository: AuthRepository;
  
  constructor() {
    this.authRepository = new AuthRepository();
  }
  
  public async login(email: string, password: string): Promise<Usuario> {
    const credenciales = this.validarCredenciales(email, password);
    return await this.authRepository.autenticarUsuario(credenciales);
  }
  
  public async logout(): Promise<void> {
    await this.authRepository.cerrarSesion();
  }
  
  private validarCredenciales(email: string, password: string): Credenciales {
    // Validación de negocio
    return { email, password };
  }
}

// ClaseService.ts
export class ClaseService {
  private claseRepository: ClaseRepository;
  private qrService: QRService;
  
  constructor() {
    this.claseRepository = new ClaseRepository();
    this.qrService = new QRService();
  }
  
  public async generarTokenQR(claseId: string): Promise<string> {
    const clase = await this.claseRepository.obtenerPorId(claseId);
    
    if (!this.validarClaseActiva(clase)) {
      throw new Error('Clase no está activa');
    }
    
    const token = this.qrService.generarToken();
    const tiempoExpiracion = this.calcularTiempoExpiracion();
    
    await this.claseRepository.actualizarToken(claseId, token, tiempoExpiracion);
    
    return token;
  }
  
  private validarClaseActiva(clase: Clase): boolean {
    return clase.estado === 'activa' && new Date() >= clase.hora_inicio;
  }
}

// AsistenciaService.ts
export class AsistenciaService {
  private asistenciaRepository: AsistenciaRepository;
  private claseRepository: ClaseRepository;
  
  public async registrarAsistencia(qrToken: string, alumnoId: string): Promise<RegistroAsistencia> {
    const clase = await this.claseRepository.obtenerPorToken(qrToken);
    
    if (!this.validarTokenQR(clase)) {
      throw new Error('QR inválido o expirado');
    }
    
    const estadoAsistencia = this.calcularEstadoAsistencia(clase);
    
    return await this.asistenciaRepository.crear({
      id_clase: clase.id,
      id_alumno: alumnoId,
      fecha_hora_registro: new Date(),
      estado: estadoAsistencia
    });
  }
  
  private validarTokenQR(clase: Clase): boolean {
    return clase && clase.token_expira > new Date();
  }
  
  private calcularEstadoAsistencia(clase: Clase): EstadoAsistencia {
    const ahora = new Date();
    const inicioClase = new Date(clase.fecha + ' ' + clase.hora_inicio);
    const diferenciaminutos = (ahora.getTime() - inicioClase.getTime()) / (1000 * 60);
    
    if (diferenciaminutos <= 10) return 'presente';
    if (diferenciaminutos <= 20) return 'tardanza';
    return 'ausente';
  }
}