class Empleado {
    constructor(nombre,cargo,salario) {
        this.nombre=nombre;
        this.cargo=cargo;
        this.salario=salario;
        this.activo=true;
    }

presentarse(){
    return `Hola, mi nombre es ${this.nombre} y mi cargo es ${this.cargo}.`
}
calcularSalarioAnual(){
    return this.salario*12;
}
desactivas(){
    this.activo = false;
    return `El empleado ${this.nombre} ha sido desactivado.`
}
instanceof(){
    return `nombre ${this.nombre}, cargo: ${this.cargo}, salario: ${history.salario}, Activo: ${this.activo}`;
}
}
class lider extends Empleado {
    constructor(nombre,salario,equipo) {
        super(nombre, "Lider de equipo", salario);
        this.equipo=equipo;

    }
presentarEquipo(){
    return `Eel equipo de ${this.nombre} está formado por: ${this.equipo.join(",")}.`;
}
info(){
    return `${super.info()}, Miembros en equipo: ${this.equipo.length}`;
}
}
const empleado1= new Empleado ("David", "Desarollador Junior", 2000000);
const empleado2= new Empleado ("Madelein", "QA tester", 2200000);   
const empleado3= new Empleado ("Stiven", "Analista", 1800000);
const empleado4= new Empleado ("Salome", "Diseñador", 2150000); 

const lider1= new lider ("Jhony", 3500000, ["David", "Madelein"]);
const lider2= new lider ("Melissa", 3800000, ["Stiven", "Salome"]);

const nomina = [empleado1,empleado2,empleado3,empleado4,lider1,lider2];
let costoMensualTotal=0;
nomina.forEach(e => costoMensualTotal += e.salario);

console.log(`Costo total mensual de nomina: ${costoMensualTotal}`);
console.log(`Costo anual total: ${costoMensualTotal*12}`);

console.log(empleado1.desactivar());
console.log(empleado1.info());

console.log(lider1.info());
console.log(lider1.presentarEquipo());
