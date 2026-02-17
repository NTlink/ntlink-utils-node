import { CSubTipoRem } from './CSubTipoRem';
import { CTipoPermiso } from './CTipoPermiso';
export declare class IdentificacionVehicular {
    configVehicular?: string;
    pesoBrutoVehicular?: number;
    placaVM?: string;
    anioModeloVM?: number;
    constructor(data?: Partial<IdentificacionVehicular>);
}
export declare class Seguros {
    aseguraRespCivil?: string;
    polizaRespCivil?: string;
    aseguraMedAmbiente?: string;
    polizaMedAmbiente?: string;
    aseguraCarga?: string;
    polizaCarga?: string;
    primaSeguro?: number;
    constructor(data?: Partial<Seguros>);
}
export declare class Remolque {
    subTipoRem?: CSubTipoRem;
    placa?: string;
    constructor(data?: Partial<Remolque>);
}
export declare class Remolques {
    remolque?: Remolque[];
    constructor(data?: Partial<Remolques>);
}
export declare class AutotransporteCP {
    identificacionVehicular?: IdentificacionVehicular;
    seguros?: Seguros;
    remolques?: Remolques;
    permSCT?: CTipoPermiso;
    numPermisoSCT?: string;
    constructor(data?: Partial<AutotransporteCP>);
}
export declare class DocumentacionAduanera {
    tipoDocumento?: string;
    numPedimento?: string;
    identDocAduanero?: string;
    rfcImpo?: string;
    constructor(data?: Partial<DocumentacionAduanera>);
}
export declare class GuiasIdentificacion {
    numeroGuiaIdentificacion?: string;
    descripGuiaIdentificacion?: string;
    pesoGuiaIdentificacion?: number;
    constructor(data?: Partial<GuiasIdentificacion>);
}
export declare class CantidadTransporta {
    cantidad?: number;
    idOrigen?: string;
    idDestino?: string;
    cvesTransporte?: string;
    constructor(data?: Partial<CantidadTransporta>);
}
export declare class DetalleMercancia {
    unidadPesoMerc?: string;
    pesoBruto?: number;
    pesoNeto?: number;
    pesoTara?: number;
    numPiezas?: number;
    constructor(data?: Partial<DetalleMercancia>);
}
export declare class MercanciaCP {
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
    constructor(data?: Partial<MercanciaCP>);
}
export declare class RemolqueCCP {
    subTipoRemCCP?: string;
    placaCCP?: string;
    constructor(data?: Partial<RemolqueCCP>);
}
export declare class RemolquesCCP {
    remolqueCCP?: RemolqueCCP[];
    constructor(data?: Partial<RemolquesCCP>);
}
export declare class ContenedorMaritimo {
    remolquesCCP?: RemolquesCCP;
    tipoContenedor?: string;
    matriculaContenedor?: string;
    numPrecinto?: string;
    idCCPRelacionado?: string;
    placaVMCCP?: string;
    fechaCertificacionCCP?: string;
    constructor(data?: Partial<ContenedorMaritimo>);
}
export declare class TransporteMaritimoCP {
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
    constructor(data?: Partial<TransporteMaritimoCP>);
}
export declare class TransporteAereoCP {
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
    constructor(data?: Partial<TransporteAereoCP>);
}
export declare class ContenedorFerroviario {
    tipoContenedor?: string;
    pesoContenedorVacio?: number;
    pesoNetoMercancia?: number;
    constructor(data?: Partial<ContenedorFerroviario>);
}
export declare class Carro {
    contenedor?: ContenedorFerroviario[];
    tipoCarro?: string;
    matriculaCarro?: string;
    guiaCarro?: string;
    toneladasNetasCarro?: number;
    constructor(data?: Partial<Carro>);
}
export declare class DerechosDePaso {
    tipoDerechoDePaso?: string;
    kilometrajePagado?: number;
    constructor(data?: Partial<DerechosDePaso>);
}
export declare class TransporteFerroviarioCP {
    derechosDePaso?: DerechosDePaso[];
    carro?: Carro[];
    tipoDeServicio?: string;
    tipoDeTrafico?: string;
    nombreAseg?: string;
    numPolizaSeguro?: string;
    constructor(data?: Partial<TransporteFerroviarioCP>);
}
export declare class MercanciasCP {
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
    constructor(data?: Partial<MercanciasCP>);
}
