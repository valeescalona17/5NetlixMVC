export default class Cl_vSuscriptor {
    constructor() {
        this.controlador = null;
        this.inCedula = document.getElementById("suscriptorForm_inCedula");
        this.inPlan = document.getElementById("suscriptorForm_inPlan");
        this.btProcesar = document.getElementById("suscriptorForm_btProcesar");
        if (!this.inCedula || !this.inPlan || !this.btProcesar)
            throw new Error("Elementos del DOM no encontrados");
        this.btProcesar.onclick = () => {
            if (!this.controlador)
                throw new Error("No hay controlador");
            this.controlador.procesarSuscriptor();
        };
    }
    get cedula() {
        return this.inCedula.value;
    }
    get plan() {
        return this.inPlan.value.toUpperCase();
    }
}
