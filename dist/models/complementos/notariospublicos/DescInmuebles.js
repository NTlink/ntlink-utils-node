"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DescInmuebles = void 0;
const DescInmueble_1 = require("./DescInmueble");
class DescInmuebles {
    constructor(data) {
        this.descInmueble = [];
        if (data) {
            Object.assign(this, data);
            if (data.descInmueble)
                this.descInmueble = data.descInmueble.map(d => new DescInmueble_1.DescInmueble(d));
        }
    }
}
exports.DescInmuebles = DescInmuebles;
//# sourceMappingURL=DescInmuebles.js.map