interface Observador {
    notificar(estado: string): void  
}

class Soporte implements Observador {
    notificar(estado: string): void {
        console.log(`Soporte notificado. ${equipo.nombre} ha cambiado su estado a ${estado}`)
    }
}

class Equipo {
    observadores: Observador[] = []

    nombre: string
    tipo: string
    estado: string

    constructor(nombre: string, tipo: string, estado: string) {
        this.nombre = nombre
        this.tipo = tipo
        this.estado = estado
    }
    
    agregarObservador(observador: Observador): void {
        this.observadores.push(observador)
    }

    eliminarObservador(observador: Observador): void {
        this.observadores = this.observadores.filter(obs => obs !== observador);
    }

    notificarObservadores(): void {
        this.observadores.forEach(obs => {
            obs.notificar(this.estado)
        });
    }

    cambiarEstado(nuevoEstado: string): void {
        this.estado = nuevoEstado
        this.notificarObservadores()
    }

}

const soporte = new Soporte();
const equipo = new Equipo("Notebook HP", "Portátil", "disponible");
equipo.agregarObservador(soporte);
equipo.cambiarEstado("en reparación");
// Soporte notificado: Notebook HP ha cambiado su estado a en reparación.