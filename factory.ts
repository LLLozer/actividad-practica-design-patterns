interface Equipo {
    detalles(): {}
}

class EquipoNotebook implements Equipo {
    nombre: string
    ram: number
    procesador: string

    constructor(nombre: string, ram: number, procesador: string) {
        this.nombre = nombre
        this.ram = ram
        this.procesador = procesador
    }

    detalles(): string {
        return `Nombre: ${this.nombre}, RAM: ${this.ram}, Procesador: ${this.procesador}`
    }
}

class EquipoDesktop implements Equipo {
    nombre: string
    ram: number
    procesador: string

    constructor(nombre: string, ram: number, procesador: string) {
        this.nombre = nombre
        this.ram = ram
        this.procesador = procesador
    }

    detalles(): string {
        return `Nombre: ${this.nombre}, RAM: ${this.ram}, Procesador: ${this.procesador}}`
    }
}

class EquipoServidor implements Equipo {
    nombre: string
    ram: number
    procesador: string

    constructor(nombre: string, ram: number, procesador: string) {
        this.nombre = nombre
        this.ram = ram
        this.procesador = procesador
    }

    detalles(): string {
        return `Nombre: ${this.nombre}, RAM: ${this.ram}, Procesador: ${this.procesador}}`
    }
}

class EquipoFactory {
    crearEquipo(tipo: string, nombre: string, ram: number, procesador: string): Equipo {
        if (tipo === "notebook") {
            return new EquipoNotebook(nombre, ram, procesador)
        }
        else if (tipo === "desktop") {
            return new EquipoDesktop(nombre, ram, procesador)
        }
        else if (tipo === "servidor") {
            return new EquipoServidor(nombre, ram, procesador)
        }
    }
}

const factory = new EquipoFactory()
const notebook = factory.crearEquipo("notebook", "Dell XPS", 16, "Intel Celeron")
console.log(notebook.detalles())