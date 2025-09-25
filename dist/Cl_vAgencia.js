import Cl_vSuscriptor from "./Cl_vSuscriptor.js";
import Cl_mSuscriptor from "./Cl_mSuscriptor.js";
export default class Cl_vAgencia {
    constructor() {
        this._controlador = null;
        this.mSuscriptor = null;
        this.salida = document.getElementById("mainForm_salida");
        if (!this.salida)
            throw new Error("Elemento salida no encontrado");
        this.vSuscriptor = new Cl_vSuscriptor();
    }
    set controlador(controlador) {
        this._controlador = controlador;
        this.vSuscriptor.controlador = controlador;
    }
    get controlador() {
        return this._controlador;
    }
    procesarSuscriptor() {
        this.mSuscriptor = new Cl_mSuscriptor({
            c: this.vSuscriptor.cedula,
            p: this.vSuscriptor.plan,
        });
        return this.mSuscriptor;
    }
    reportarSuscriptor({ porcPlanC = 0, planFavorito = "", }) {
        if (!this.mSuscriptor)
            throw new Error("No hay suscriptor procesado");
        this.salida.innerHTML += `<br><br>Suscriptor con cédula ${this.mSuscriptor.cedula} debe pagar ${this.mSuscriptor.pagoTotal()} Bs
    <br><br>Porcentaje de suscriptores con plan C: ${porcPlanC}%
    <br>${planFavorito}`;
    }
}
