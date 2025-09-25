export default class Cl_mAgencia {
    constructor() {
        this.ctA = 0;
        this.ctB = 0;
        this.ctC = 0;
    }
    // Procesa un suscriptor individual (objeto)
    procesarSuscriptor(s) {
        if (s.plan === 'A') {
            this.ctA++;
        }
        else if (s.plan === 'B') {
            this.ctB++;
        }
        else if (s.plan === 'C') {
            this.ctC++;
        }
    }
    totalSuscriptores() {
        return this.ctA + this.ctB + this.ctC;
    }
    porcSuscriptores() {
        return (this.ctC * 100 / this.totalSuscriptores());
    }
    // Devuelve el resultado completo del plan favorito
    planFavorito() {
        let resultado = '';
        if (this.ctA > this.ctB && this.ctA > this.ctC) {
            resultado = 'Cuál es el plan favorito: Plan A';
        }
        else if (this.ctB > this.ctA && this.ctB > this.ctC) {
            resultado = 'Cuál es el plan favorito: Plan B';
        }
        else if (this.ctC > this.ctA && this.ctC > this.ctB) {
            resultado = 'Cuál es el plan favorito: Plan C';
        }
        else {
            // Empates entre dos o tres
            if (this.ctA === this.ctB && this.ctA > this.ctC) {
                resultado = 'Cuál es el plan favorito: Iguales de favorito: Plan A y Plan B';
            }
            else if (this.ctA === this.ctC && this.ctA > this.ctB) {
                resultado = 'Cuál es el plan favorito: Iguales de favorito: Plan A y Plan C';
            }
            else if (this.ctB === this.ctC && this.ctB > this.ctA) {
                resultado = 'Cuál es el plan favorito: Iguales de favorito: Plan B y Plan C';
            }
            else {
                resultado = 'Cuál es el plan favorito: Iguales de favorito: Plan A, Plan B y Plan C';
            }
        }
        return resultado;
    }
}
