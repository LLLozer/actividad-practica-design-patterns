interface Equipo {
    detalles(): {}
}

class EquipoNotebook implements Equipo {
    nombre: string
    ram: string
    procesador: string

    constructor(nombre: string, ram: string, procesador: string) {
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
    ram: string
    procesador: string

    constructor(nombre: string, ram: string, procesador: string) {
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
    ram: string
    procesador: string

    constructor(nombre: string, ram: string, procesador: string) {
        this.nombre = nombre
        this.ram = ram
        this.procesador = procesador
    }

    detalles(): string {
        return `Nombre: ${this.nombre}, RAM: ${this.ram}, Procesador: ${this.procesador}}`
    }
}

class EquipoFactory {
    crearEquipo(tipo: string, nombre: string, ram: string, procesador: string): Equipo {
        if (tipo === "Notebook") {
            return new EquipoNotebook(nombre, ram, procesador)
        }
        else if (tipo === "Desktop") {
            return new EquipoDesktop(nombre, ram, procesador)
        }
        else if (tipo === "Servidor") {
            return new EquipoServidor(nombre, ram, procesador)
        }
        throw new Error("Tipo inválido")
    }
}

const factory = new EquipoFactory();
const Notebook = factory.crearEquipo("Notebook", "Dell XPS", "16GB", "i7");
console.log(Notebook.detalles());
// Tipo: Notebook, Nombre: Dell XPS, RAM: 16GB, Procesador: i7