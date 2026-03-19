export default class Cl_mPersona {
  private _nombre: string = "";
  private _ingreso: number = 0;
  private _peso: number = 0;

  constructor(
    { nombre, ingreso, peso }: { nombre: string; ingreso: number; peso: number } = {
      nombre: "",
      ingreso: 0,
      peso: 0,
    },
  ) {
    this.nombre = nombre;
    this.ingreso = ingreso;
    this.peso = peso;
  }

  set nombre(nombre: string) {
    this._nombre = nombre;
  }
  get nombre(): string {
    return this._nombre;
  }
  set ingreso(ingreso: number) {
    this._ingreso = +ingreso;
  }
  get ingreso(): number {
    return this._ingreso;
  }
  set peso(peso: number) {
    this._peso = +peso;
  }
  get peso(): number {
    return this._peso;
  }
}
