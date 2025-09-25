import Cl_controlador from "./Cl_controlador.js";
import Cl_vSuscriptor from "./Cl_vSuscriptor.js";
import Cl_mSuscriptor from "./Cl_mSuscriptor.js";

export default class Cl_vAgencia {
  private _controlador: Cl_controlador | null = null;
  private salida: HTMLElement;
  private vSuscriptor: Cl_vSuscriptor;
  private mSuscriptor: Cl_mSuscriptor | null = null;

  constructor() {
    this.salida = document.getElementById("mainForm_salida") as HTMLElement;
    if (!this.salida) throw new Error("Elemento salida no encontrado");
    this.vSuscriptor = new Cl_vSuscriptor();
  }

  set controlador(controlador: Cl_controlador | null) {
    this._controlador = controlador;
    this.vSuscriptor.controlador = controlador;
  }

  get controlador(): Cl_controlador | null {
    return this._controlador;
  }

  procesarSuscriptor(): Cl_mSuscriptor {
    this.mSuscriptor = new Cl_mSuscriptor({
      c: this.vSuscriptor.cedula,
      p: this.vSuscriptor.plan,
    });
    return this.mSuscriptor;
  }

  reportarSuscriptor({
    porcPlanC = 0,
    planFavorito = "",
  }): void {
    if (!this.mSuscriptor) throw new Error("No hay suscriptor procesado");
    this.salida.innerHTML += `<br><br>Suscriptor con cédula ${this.mSuscriptor.cedula} debe pagar ${this.mSuscriptor.pagoTotal()} Bs
    <br><br>Porcentaje de suscriptores con plan C: ${porcPlanC}%
    <br>${planFavorito}`;
  }
}
