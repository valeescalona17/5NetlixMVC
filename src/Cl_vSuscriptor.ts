import Cl_controlador from "./Cl_controlador.js";

export default class Cl_vSuscriptor {
  public controlador: Cl_controlador | null = null;
  private inCedula: HTMLInputElement;
  private inPlan: HTMLInputElement;
  public btProcesar: HTMLElement;

  constructor() {
    this.inCedula = document.getElementById("suscriptorForm_inCedula") as HTMLInputElement;
    this.inPlan = document.getElementById("suscriptorForm_inPlan") as HTMLInputElement;
    this.btProcesar = document.getElementById("suscriptorForm_btProcesar") as HTMLElement;

    if (!this.inCedula || !this.inPlan || !this.btProcesar)
      throw new Error("Elementos del DOM no encontrados");

    this.btProcesar.onclick = () => {
      if (!this.controlador) throw new Error("No hay controlador");
      this.controlador.procesarSuscriptor();
    };
  }

  get cedula(): string {
    return this.inCedula.value;
  }

  get plan(): string {
    return this.inPlan.value.toUpperCase();
  }
}
