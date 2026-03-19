import Cl_mIngreso from "../models/Cl_mIngreso.js";

export default class Cl_vIngreso {
  lblPromedio: HTMLLabelElement;
  lblMenor: HTMLLabelElement;
  lblPesoPromedio: HTMLLabelElement;
  btNuevoIngreso: HTMLButtonElement;

  constructor() {
    this.btNuevoIngreso = document.getElementById(
      "body_btNuevoIngreso",
    ) as HTMLButtonElement;
    this.lblPromedio = document.getElementById(
      "body_lblPromedio",
    ) as HTMLLabelElement;
    this.lblMenor = document.getElementById(
      "body_lblMenor",
    ) as HTMLLabelElement;
    this.lblPesoPromedio = document.getElementById(
      "body_lblPesoPromedio",
    ) as HTMLLabelElement;
  }

  reportar({ ingreso }: { ingreso: Cl_mIngreso }): void {
    this.lblPromedio!.innerHTML = `${ingreso.ingresoPromedio}`;
    this.lblMenor!.innerHTML = `${ingreso.ingresoMenor}`;
    this.lblPesoPromedio!.innerHTML = `${ingreso.pesoPromedio}`;
  }
}
