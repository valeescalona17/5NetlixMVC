export default class Cl_controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
    }
    procesarSuscriptor() {
        this.modelo.procesarSuscriptor(this.vista.procesarSuscriptor());
        this.vista.reportarSuscriptor({
            porcPlanC: this.modelo.porcSuscriptores(),
            planFavorito: this.modelo.planFavorito(),
        });
    }
}
