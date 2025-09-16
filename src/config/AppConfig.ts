import { TipoSeguimiento } from "./types/iglesia.types";

///app config mvc 
interface IIglesiaSettings {
    iglesia: {
        nombre: string;
        direccion: string;
        telefono: string;
        email: string;
        pastor: string;
    };
    eventos: {
        tiposPermitidos: string[];
        horariosDisponibles: string[];
        duracionMaximaHoras: number;
    };
    ministerios: {
        areasDisponibles: string[];
        cargosPermitidos: string[];
    };
    seguimiento: {
        diasParaSeguimiento: number;
        tiposSeguimiento: TipoSeguimiento[];
    };
    reportes: {
        periodosDisponibles: string[];
        formatosExportacion: string[];
    };
}

export class IglesiaConfig {
    private static instance: IglesiaConfig;
    private settings: IIglesiaSettings;

    private constructor() {
        this.settings = {
            iglesia: {
                nombre: "Iglesia Bienaventuranzas",
                direccion: process.env.IGLESIA_DIRECCION || "Santa Cruz, Bolivia",
                telefono: process.env.IGLESIA_TELEFONO || "+591-123-456789",
                email: process.env.IGLESIA_EMAIL || "info@bienaventuranzas.org",
                pastor: process.env.PASTOR_PRINCIPAL || "Pastor Principal"
            },
            eventos: {
                tiposPermitidos: ['Culto', 'Reunión', 'Conferencia', 'Evento Social', 'Estudio Bíblico', 'Oración'],
                horariosDisponibles: ['09:00', '11:00', '15:00', '17:00', '19:00'],
                duracionMaximaHoras: 4
            },
            ministerios: {
                areasDisponibles: ['Música', 'Enseñanza', 'Evangelismo', 'Jóvenes', 'Niños', 'Ancianos', 'Diaconía'],
                cargosPermitidos: ['Director', 'Coordinador', 'Asistente', 'Voluntario', 'Líder']
            },
            seguimiento: {
                diasParaSeguimiento: 7,
                tiposSeguimiento: ['llamada', 'visita', 'email', 'whatsapp']
            },
            reportes: {
                periodosDisponibles: ['semanal', 'mensual', 'trimestral', 'anual'],
                formatosExportacion: ['PDF', 'Excel', 'CSV']
            }
        };
    }

    public static getInstance(): IglesiaConfig {
        if (!IglesiaConfig.instance) {
            IglesiaConfig.instance = new IglesiaConfig();
        }
        return IglesiaConfig.instance;
    }

    public get<K extends keyof IIglesiaSettings>(key: K): IIglesiaSettings[K] {
        return this.settings[key];
    }

    public getIglesiaInfo() {
        return this.settings.iglesia;
    }

    public getTiposEventosPermitidos(): string[] {
        return this.settings.eventos.tiposPermitidos;
    }

    public getAreasMinisteriales(): string[] {
        return this.settings.ministerios.areasDisponibles;
    }
}