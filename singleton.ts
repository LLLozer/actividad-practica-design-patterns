interface Equipo {
    nombre: string
    tipo: string
    estado: string
}

class Inventario {
    private static instancia: Inventario
    private equipos: Equipo[] = []

    constructor() {}

    public static obtenerInstancia(): Inventario {
        if (!Inventario.instancia) {
            this.instancia = new Inventario()
        }
        return Inventario.instancia
    }

    agregarEquipo(nuevoEquipo: Equipo): void {
       this.equipos.push(nuevoEquipo)
    }

    listarEquipos(): Equipo[] {
        return this.equipos
    }
}

const inventario = new Inventario()
inventario.agregarEquipo({nombre: "Notebook", tipo: "Portátil", estado: "Disponible"})
console.log(inventario.listarEquipos())
