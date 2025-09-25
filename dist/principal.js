import Cl_mAgencia from "./Cl_mAgencia.js";
import Cl_vAgencia from "./Cl_vAgencia.js";
import Cl_controlador from "./Cl_controlador.js";
export default class Cl_principal {
    constructor() {
        let modelo = new Cl_mAgencia();
        let vista = new Cl_vAgencia();
        let controlador = new Cl_controlador(modelo, vista);
        vista.controlador = controlador;
    }
}
