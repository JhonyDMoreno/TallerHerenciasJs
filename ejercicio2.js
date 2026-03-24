class Contenido {
    constructor(titulo,genero,anio) {
        this.titulo=titulo;
        this.genero=genero;
        this.anio=anio;
        this.disponible=true;
    }

ficha(){
    return `${this.titulo} | Genero: ${this.genero} | Año: ${this.anio}`;

}
retirar(){
    this.disponible = false ;
    return `${this.titulo} ha sido returado del catalogo`
}
estado(){
    return this.disponible ? "Disponible" : "Retirado"; 
}
}

class pelicula extends Contenido {
    constructor(titulo,genero,anio,duracion) {
        super (titulo,genero,anio,duracion);
        this.duracion = duracion;
    }
    duracionFormateada(){
        const horas = Math.floor (this.duracion/60);
        const minutos = this.duracion %60;
        return`${horas}h  ${minutos} min`
    }
    ficha(){
        return `${super.ficha()} | Duracion: ${this.duracionFormateada()}`;

    }
}

class Serie extends Contenido {
    constructor(titulo, genero,anio,temporadas) {
        super(titulo,genero,anio);
        this.temporadas=temporadas;
        this.episodioPorTemporda= 0;
        
    }

    RegistrarEpisodios (cantidad){
        this.episodioPorTemporda=cantidad;
        return `se han registrado ${cantidad} episodios por temporada`;
    }
    totalEpisodios(){
        return this.temporadas*this.episodioPorTemporda;

    }
    ficha (){
        return `${super.ficha()} | Temporadas: ${this.temporadas} |Total Episodios: ${this.totalEpisodios}`;

    }
}

const catalogo = [
    new pelicula("Inception", "Sci-Fi", 2010 ,148),
    new pelicula("The Matrix", "Accion", 1999,136),
    new pelicula("Interstellar", "Drama",2014,169),
    new Serie("Breaking Bad", "Drama",2008,5),
    new Serie("Dark", "Supenso",2017,3),
    new Serie("The Bear", "Comedia", 2022,2),
];

catalogo[3].RegistrarEpisodios(13);

console.log("**===--CATALOGO COMPLETO--===**")
catalogo.forEach(iten=> console.log(item.ficha()));

console.log(catalogo[0],retirar());
console.log(catalogo[4].retirar());

let contadorDisponibles= 0;
for (let item of catalogo){
    if (item.disponible){
        contadorDisponibles++;
    }
}
console.log(`Contenidos actualmente disponibles : ${contadorDisponibles}`);
    