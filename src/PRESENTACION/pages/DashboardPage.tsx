// DashboardPage.tsx
export class DashboardPage extends React.Component {
  componentDidMount() {
    this.cargarDatosIniciales();
  }
  
  private cargarDatosIniciales = async () => {
    // Lógica de carga inicial
  };
}

// ReportesPage.tsx
export class ReportesPage extends React.Component {
  private reporteService: ReporteService;
  
  generarReporte = async (filtros: FiltroReporte) => {
    const datos = await this.reporteService.generarReporteAsistencia(filtros);
    this.setState({ reporteData: datos });
  };
}