import { CSubTipoRem } from './CSubTipoRem';
import { CTipoPermiso } from './CTipoPermiso';

// --- Inner classes for Autotransporte ---

export class IdentificacionVehicular {
    configVehicular?: string;
    pesoBrutoVehicular?: number;
    placaVM?: string;
    anioModeloVM?: number;

    constructor(data?: Partial<IdentificacionVehicular>) {
        if (data) Object.assign(this, data);
    }
}

export class Seguros {
    aseguraRespCivil?: string;
    polizaRespCivil?: string;
    aseguraMedAmbiente?: string;
    polizaMedAmbiente?: string;
    aseguraCarga?: string;
    polizaCarga?: string;
    primaSeguro?: number;

    constructor(data?: Partial<Seguros>) {
        if (data) Object.assign(this, data);
    }
}

export class Remolque {
    subTipoRem?: CSubTipoRem;
    placa?: string;

    constructor(data?: Partial<Remolque>) {
        if (data) Object.assign(this, data);
    }
}

export class Remolques {
    remolque?: Remolque[];

    constructor(data?: Partial<Remolques>) {
        if (data) {
            Object.assign(this, data);
            if (data.remolque) this.remolque = data.remolque.map(r => new Remolque(r));
        }
    }
}

export class AutotransporteCP {
    identificacionVehicular?: IdentificacionVehicular;
    seguros?: Seguros;
    remolques?: Remolques;
    permSCT?: CTipoPermiso;
    numPermisoSCT?: string;

    constructor(data?: Partial<AutotransporteCP>) {
        if (data) {
            Object.assign(this, data);
            if (data.identificacionVehicular) this.identificacionVehicular = new IdentificacionVehicular(data.identificacionVehicular);
            if (data.seguros) this.seguros = new Seguros(data.seguros);
            if (data.remolques) this.remolques = new Remolques(data.remolques);
        }
    }
}

// --- Inner classes for Mercancia ---

export class DocumentacionAduanera {
    tipoDocumento?: string;
    numPedimento?: string;
    identDocAduanero?: string;
    rfcImpo?: string;

    constructor(data?: Partial<DocumentacionAduanera>) {
        if (data) Object.assign(this, data);
    }
}

export class GuiasIdentificacion {
    numeroGuiaIdentificacion?: string;
    descripGuiaIdentificacion?: string;
    pesoGuiaIdentificacion?: number;

    constructor(data?: Partial<GuiasIdentificacion>) {
        if (data) Object.assign(this, data);
    }
}

export class CantidadTransporta {
    cantidad?: number;
    idOrigen?: string;
    idDestino?: string;
    cvesTransporte?: string;

    constructor(data?: Partial<CantidadTransporta>) {
        if (data) Object.assign(this, data);
    }
}

export class DetalleMercancia {
    unidadPesoMerc?: string;
    pesoBruto?: number;
    pesoNeto?: number;
    pesoTara?: number;
    numPiezas?: number;

    constructor(data?: Partial<DetalleMercancia>) {
        if (data) Object.assign(this, data);
    }
}

export class MercanciaCP {
    documentacionAduanera?: DocumentacionAduanera[];
    guiasIdentificacion?: GuiasIdentificacion[];
    cantidadTransporta?: CantidadTransporta[];
    detalleMercancia?: DetalleMercancia;
    bienesTransp?: string;
    claveSTCC?: string;
    descripcion?: string;
    cantidad?: number;
    claveUnidad?: string;
    unidad?: string;
    dimensiones?: string;
    materialPeligroso?: string;
    cveMaterialPeligroso?: string;
    embalaje?: string;
    descripEmbalaje?: string;
    sectorCOFEPRIS?: string;
    nombreIngredienteActivo?: string;
    nomQuimico?: string;
    denominacionGenericaProd?: string;
    denominacionDistintivaProd?: string;
    fabricante?: string;
    fechaCaducidad?: string;
    loteMedicamento?: string;
    formaFarmaceutica?: string;
    condicionesEspTransp?: string;
    registroSanitarioFolioAutorizacion?: string;
    permisoImportacion?: string;
    folioImpoVUCEM?: string;
    numCAS?: string;
    razonSocialEmpImp?: string;
    numRegSanPlagCOFEPRIS?: string;
    datosFabricante?: string;
    datosFormulador?: string;
    datosMaquilador?: string;
    usoAutorizado?: string;
    pesoEnKg?: number;
    valorMercancia?: number;
    moneda?: string;
    fraccionArancelaria?: string;
    uuidComercioExt?: string;
    tipoMateria?: string;
    descripcionMateria?: string;

    constructor(data?: Partial<MercanciaCP>) {
        if (data) {
            Object.assign(this, data);
            if (data.documentacionAduanera) this.documentacionAduanera = data.documentacionAduanera.map(d => new DocumentacionAduanera(d));
            if (data.guiasIdentificacion) this.guiasIdentificacion = data.guiasIdentificacion.map(g => new GuiasIdentificacion(g));
            if (data.cantidadTransporta) this.cantidadTransporta = data.cantidadTransporta.map(c => new CantidadTransporta(c));
            if (data.detalleMercancia) this.detalleMercancia = new DetalleMercancia(data.detalleMercancia);
        }
    }
}


// --- Transporte Maritimo ---


export class RemolqueCCP {
    subTipoRemCCP?: string;
    placaCCP?: string;

    constructor(data?: Partial<RemolqueCCP>) {
        if (data) Object.assign(this, data);
    }
}

export class RemolquesCCP {
    remolqueCCP?: RemolqueCCP[];

    constructor(data?: Partial<RemolquesCCP>) {
        if (data) {
            Object.assign(this, data);
            if (data.remolqueCCP) this.remolqueCCP = data.remolqueCCP.map(r => new RemolqueCCP(r));
        }
    }
}

export class ContenedorMaritimo {
    remolquesCCP?: RemolquesCCP;
    tipoContenedor?: string;
    matriculaContenedor?: string;
    numPrecinto?: string;
    idCCPRelacionado?: string;
    placaVMCCP?: string;
    fechaCertificacionCCP?: string;

    constructor(data?: Partial<ContenedorMaritimo>) {
        if (data) {
            Object.assign(this, data);
            if (data.remolquesCCP) this.remolquesCCP = new RemolquesCCP(data.remolquesCCP);
        }
    }
}

export class TransporteMaritimoCP {
    contenedor?: ContenedorMaritimo[];
    permSCT?: string;
    numPermisoSCT?: string;
    nombreAseg?: string;
    numPolizaSeguro?: string;
    tipoEmbarcacion?: string;
    matricula?: string;
    numeroOMI?: string;
    anioEmbarcacion?: number;
    nombreEmbarc?: string;
    nacionalidadEmbarc?: string;
    unidadesDeArqBruto?: number;
    tipoCarga?: string;
    eslora?: number;
    manga?: number;
    calado?: number;
    puntal?: number;
    lineaNaviera?: string;
    nombreAgenteNaviero?: string;
    numAutorizacionNaviero?: string;
    numViaje?: string;
    numConocEmbarc?: string;
    permisoTempNavegacion?: string;

    constructor(data?: Partial<TransporteMaritimoCP>) {
        if (data) {
            Object.assign(this, data);
            if (data.contenedor) this.contenedor = data.contenedor.map(c => new ContenedorMaritimo(c));
        }
    }
}

// --- Transporte Aereo ---

export class TransporteAereoCP {
    permSCT?: string;
    numPermisoSCT?: string;
    matriculaAeronave?: string;
    nombreAseg?: string;
    numPolizaSeguro?: string;
    numeroGuia?: string;
    lugarContrato?: string;
    codigoTransportista?: string;
    rfcEmbarcador?: string;
    numRegIdTribEmbarc?: string;
    residenciaFiscalEmbarc?: string;
    nombreEmbarcador?: string;

    constructor(data?: Partial<TransporteAereoCP>) {
        if (data) Object.assign(this, data);
    }
}

// --- Transporte Ferroviario ---

export class ContenedorFerroviario {
    tipoContenedor?: string;
    pesoContenedorVacio?: number;
    pesoNetoMercancia?: number;

    constructor(data?: Partial<ContenedorFerroviario>) {
        if (data) Object.assign(this, data);
    }
}

export class Carro {
    contenedor?: ContenedorFerroviario[];
    tipoCarro?: string;
    matriculaCarro?: string;
    guiaCarro?: string;
    toneladasNetasCarro?: number;

    constructor(data?: Partial<Carro>) {
        if (data) {
            Object.assign(this, data);
            if (data.contenedor) this.contenedor = data.contenedor.map(c => new ContenedorFerroviario(c));
        }
    }
}

export class DerechosDePaso {
    tipoDerechoDePaso?: string;
    kilometrajePagado?: number;

    constructor(data?: Partial<DerechosDePaso>) {
        if (data) Object.assign(this, data);
    }
}

export class TransporteFerroviarioCP {
    derechosDePaso?: DerechosDePaso[];
    carro?: Carro[];
    tipoDeServicio?: string;
    tipoDeTrafico?: string;
    nombreAseg?: string;
    numPolizaSeguro?: string;

    constructor(data?: Partial<TransporteFerroviarioCP>) {
        if (data) {
            Object.assign(this, data);
            if (data.derechosDePaso) this.derechosDePaso = data.derechosDePaso.map(d => new DerechosDePaso(d));
            if (data.carro) this.carro = data.carro.map(c => new Carro(c));
        }
    }
}

// --- Main Mercancias Class ---

export class MercanciasCP {
    mercancia?: MercanciaCP[];
    autotransporte?: AutotransporteCP;
    transporteMaritimo?: TransporteMaritimoCP;
    transporteAereo?: TransporteAereoCP;
    transporteFerroviario?: TransporteFerroviarioCP;
    pesoBrutoTotal?: number;
    unidadPeso?: string;
    pesoNetoTotal?: number;
    numTotalMercancias?: number;
    cargoPorTasacion?: number;
    logisticaInversaRecoleccionDevolucion?: string;

    constructor(data?: Partial<MercanciasCP>) {
        if (data) {
            Object.assign(this, data);
            if (data.mercancia) this.mercancia = data.mercancia.map(m => new MercanciaCP(m));
            if (data.autotransporte) this.autotransporte = new AutotransporteCP(data.autotransporte);
            if (data.transporteMaritimo) this.transporteMaritimo = new TransporteMaritimoCP(data.transporteMaritimo);
            if (data.transporteAereo) this.transporteAereo = new TransporteAereoCP(data.transporteAereo);
            if (data.transporteFerroviario) this.transporteFerroviario = new TransporteFerroviarioCP(data.transporteFerroviario);
        }
    }
}
