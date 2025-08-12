function Automovil(marca, modelo, color, anio, titular) {
    this.marca = marca;
    this.modelo = modelo;
    this.color = color;
    this.anio = anio;
    this.titular = titular;
}

let auto1 = new Automovil("ford","fiesta","rojo","2025","carlos");
let auto2 = new Automovil("Toyota ","Corolla","azul","2023","alejandro");
let auto3 = new Automovil("Volkswagen ","Golf","negro","2019","luis");

Automovil.prototype.venderAutomovil = function(dueno){
    dueno = "Amancio";
    this.titular = dueno;
}
Automovil.prototype.verAuto = function(){
    return ` ${this.marca} ${this.modelo} - ${this.anio} - ${this.titular}`;
}
Automovil.prototype.encender = function(){
    console.log("El automovil esta en marcha");
}
function mostrarAutomoviles(){
    let listaCarros =[auto1,auto2,auto3];
    const listaElemento = document.getElementById("miLista");
    for(let auto of listaCarros){
       const li = document.createElement('li') ;
       li.innerText = auto.verAuto();
       listaElemento.appendChild(li);
    }

}