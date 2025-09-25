import Cl_mAgencia from "./Cl_mAgencia.js";
import Cl_vAgencia from "./Cl_vAgencia.js";

export default class Cl_controlador {
  public modelo: Cl_mAgencia;
  public vista: Cl_vAgencia;

  constructor(modelo: Cl_mAgencia, vista: Cl_vAgencia) {
    this.modelo = modelo;
    this.vista = vista;
  }

  procesarSuscriptor(): void {
    this.modelo.procesarSuscriptor(this.vista.procesarSuscriptor());
    this.vista.reportarSuscriptor({
      porcPlanC: this.modelo.porcSuscriptores(),
      planFavorito: this.modelo.planFavorito(),
    });
  }
}
