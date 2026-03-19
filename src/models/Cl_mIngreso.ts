import Cl_mPersona from "./Cl_mPersona.js";

export default class Cl_mIngreso {
  private acIngresos: number;
  private contPersona: number;
  private ingMenor: number;
  private acPeso: number;

  constructor() {
    this.acIngresos = 0;
    this.contPersona = 0;
    this.ingMenor = 9999;
    this.acPeso = 0;
  }

  procesarPersona(p: Cl_mPersona): void {
    this.contPersona++;
    this.acIngresos += p.ingreso;
    this.acPeso += p.peso;

    if (p.ingreso < this.ingMenor) {
      this.ingMenor = p.ingreso;
    }
  }

  get ingresoPromedio(): number {
    if (this.contPersona > 0) {
      return this.acIngresos / this.contPersona;
    }
    return 0;
  }

  get ingresoMenor(): number {
    return this.ingMenor;
  }

  get contPersonas(): number {
    return this.contPersona;
  }

  get pesoPromedio(): number {
    if (this.contPersona > 0) {
      return this.acPeso / this.contPersona;
    }
    return 0;
  }
}
