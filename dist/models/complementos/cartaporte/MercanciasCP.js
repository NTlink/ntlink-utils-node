"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MercanciasCP = exports.TransporteFerroviarioCP = exports.DerechosDePaso = exports.Carro = exports.ContenedorFerroviario = exports.TransporteAereoCP = exports.TransporteMaritimoCP = exports.ContenedorMaritimo = exports.RemolquesCCP = exports.RemolqueCCP = exports.MercanciaCP = exports.DetalleMercancia = exports.CantidadTransporta = exports.GuiasIdentificacion = exports.DocumentacionAduanera = exports.AutotransporteCP = exports.Remolques = exports.Remolque = exports.Seguros = exports.IdentificacionVehicular = void 0;
class IdentificacionVehicular {
    constructor(data) {
        if (data)
            Object.assign(this, data);
    }
}
exports.IdentificacionVehicular = IdentificacionVehicular;
class Seguros {
    constructor(data) {
        if (data)
            Object.assign(this, data);
    }
}
exports.Seguros = Seguros;
class Remolque {
    constructor(data) {
        if (data)
            Object.assign(this, data);
    }
}
exports.Remolque = Remolque;
class Remolques {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.remolque)
                this.remolque = data.remolque.map(r => new Remolque(r));
        }
    }
}
exports.Remolques = Remolques;
class AutotransporteCP {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.identificacionVehicular)
                this.identificacionVehicular = new IdentificacionVehicular(data.identificacionVehicular);
            if (data.seguros)
                this.seguros = new Seguros(data.seguros);
            if (data.remolques)
                this.remolques = new Remolques(data.remolques);
        }
    }
}
exports.AutotransporteCP = AutotransporteCP;
class DocumentacionAduanera {
    constructor(data) {
        if (data)
            Object.assign(this, data);
    }
}
exports.DocumentacionAduanera = DocumentacionAduanera;
class GuiasIdentificacion {
    constructor(data) {
        if (data)
            Object.assign(this, data);
    }
}
exports.GuiasIdentificacion = GuiasIdentificacion;
class CantidadTransporta {
    constructor(data) {
        if (data)
            Object.assign(this, data);
    }
}
exports.CantidadTransporta = CantidadTransporta;
class DetalleMercancia {
    constructor(data) {
        if (data)
            Object.assign(this, data);
    }
}
exports.DetalleMercancia = DetalleMercancia;
class MercanciaCP {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.documentacionAduanera)
                this.documentacionAduanera = data.documentacionAduanera.map(d => new DocumentacionAduanera(d));
            if (data.guiasIdentificacion)
                this.guiasIdentificacion = data.guiasIdentificacion.map(g => new GuiasIdentificacion(g));
            if (data.cantidadTransporta)
                this.cantidadTransporta = data.cantidadTransporta.map(c => new CantidadTransporta(c));
            if (data.detalleMercancia)
                this.detalleMercancia = new DetalleMercancia(data.detalleMercancia);
        }
    }
}
exports.MercanciaCP = MercanciaCP;
class RemolqueCCP {
    constructor(data) {
        if (data)
            Object.assign(this, data);
    }
}
exports.RemolqueCCP = RemolqueCCP;
class RemolquesCCP {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.remolqueCCP)
                this.remolqueCCP = data.remolqueCCP.map(r => new RemolqueCCP(r));
        }
    }
}
exports.RemolquesCCP = RemolquesCCP;
class ContenedorMaritimo {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.remolquesCCP)
                this.remolquesCCP = new RemolquesCCP(data.remolquesCCP);
        }
    }
}
exports.ContenedorMaritimo = ContenedorMaritimo;
class TransporteMaritimoCP {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.contenedor)
                this.contenedor = data.contenedor.map(c => new ContenedorMaritimo(c));
        }
    }
}
exports.TransporteMaritimoCP = TransporteMaritimoCP;
class TransporteAereoCP {
    constructor(data) {
        if (data)
            Object.assign(this, data);
    }
}
exports.TransporteAereoCP = TransporteAereoCP;
class ContenedorFerroviario {
    constructor(data) {
        if (data)
            Object.assign(this, data);
    }
}
exports.ContenedorFerroviario = ContenedorFerroviario;
class Carro {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.contenedor)
                this.contenedor = data.contenedor.map(c => new ContenedorFerroviario(c));
        }
    }
}
exports.Carro = Carro;
class DerechosDePaso {
    constructor(data) {
        if (data)
            Object.assign(this, data);
    }
}
exports.DerechosDePaso = DerechosDePaso;
class TransporteFerroviarioCP {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.derechosDePaso)
                this.derechosDePaso = data.derechosDePaso.map(d => new DerechosDePaso(d));
            if (data.carro)
                this.carro = data.carro.map(c => new Carro(c));
        }
    }
}
exports.TransporteFerroviarioCP = TransporteFerroviarioCP;
class MercanciasCP {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.mercancia)
                this.mercancia = data.mercancia.map(m => new MercanciaCP(m));
            if (data.autotransporte)
                this.autotransporte = new AutotransporteCP(data.autotransporte);
            if (data.transporteMaritimo)
                this.transporteMaritimo = new TransporteMaritimoCP(data.transporteMaritimo);
            if (data.transporteAereo)
                this.transporteAereo = new TransporteAereoCP(data.transporteAereo);
            if (data.transporteFerroviario)
                this.transporteFerroviario = new TransporteFerroviarioCP(data.transporteFerroviario);
        }
    }
}
exports.MercanciasCP = MercanciasCP;
//# sourceMappingURL=MercanciasCP.js.map