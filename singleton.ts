class Inventario {
    private static instancia: Inventario
    private equipo: string[] = []

    // equipo[] va a tener: ...
    // nombre: string
    // tipo: string
    // estado: string

    constructor() {}

    public static obtenerInstancia(): Inventario {
        if (!this.instancia) {
            this.instancia = new Inventario()
        }
        return this.instancia
    }

    agregarEquipo(nuevoEquipo: string): void {
       this.equipo.push(nuevoEquipo)
    }

    listarEquipos(): string[] {
        return this.equipo
    }
}

const inventario = new Inventario()
inventario.agregarEquipo("Notebook HP, Portátil, Disponible")
console.log(inventario.listarEquipos())
