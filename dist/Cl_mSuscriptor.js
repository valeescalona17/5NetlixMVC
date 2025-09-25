export default class Cl_mSuscriptor {
    constructor({ c = "", p = "" }) {
        this._cedula = "";
        this._plan = "";
        this._cedula = c;
        this._plan = p.toUpperCase();
    }
    get cedula() {
        return this._cedula;
    }
    set cedula(value) {
        this._cedula = value;
    }
    get plan() {
        return this._plan;
    }
    set plan(value) {
        this._plan = value;
    }
    pagoTotal() {
        let precioBase = 0;
        if (this.plan === "A") {
            precioBase = 3.00;
            return precioBase + (precioBase * 0.10);
        }
        if (this.plan === "B") {
            precioBase = 5.00;
            return precioBase + (precioBase * 0.10);
        }
        if (this.plan === "C") {
            precioBase = 10.00;
            return precioBase; // ya incluye conexión
        }
        return 0; // por si el plan no es válido
    }
}
