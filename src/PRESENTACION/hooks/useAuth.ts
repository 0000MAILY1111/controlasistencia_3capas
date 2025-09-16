// useAuth.ts
export class AuthHook {
  static useAuth() {
    const [usuario, setUsuario] = useState<Usuario | null>(null);
    const [loading, setLoading] = useState(true);
    
    return { usuario, loading, login, logout };
  }
}

// useAsistencia.ts
export class AsistenciaHook {
  static useAsistencia() {
    const [asistencias, setAsistencias] = useState<RegistroAsistencia[]>([]);
    
    return { asistencias, registrarAsistencia, obtenerAsistencias };
  }
}