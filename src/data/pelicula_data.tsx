
export interface Pelicula {
    id_pelicula: number;
    nombre: string; 
    imagen: string; 
    año: number; 
    sinopsis: string; 
    director: string; 
    calificacion: number;
}

export const peliculasData: Pelicula[] = [
    {id_pelicula: 1, nombre: 'Coraline y la puerta secreta', imagen: 'https://image.tmdb.org/t/p/original/gPMh5rsVrDDAYMDbTcz6Up1DQ4z.jpg', año: 2009, 
     sinopsis: 'Una niña aventurera de 11 años encuentra otro mundo que es una versión extrañamente idealizada de su hogar frustrante, pero tiene secretos siniestros.',
     director: 'Henry Selick', calificacion: 4},
    {id_pelicula: 2, nombre: 'Interestelar', imagen: 'https://image.tmdb.org/t/p/original/nrSaXF39nDfAAeLKksRCyvSzI2a.jpg', año: 2014,
     sinopsis: 'Un grupo de exploradores prueban los saltos a través de agujeros de gusano en búsqueda de la sobrevivencia de la humanidad.',
     director: 'Christopher Nolan', calificacion: 5},
    {id_pelicula: 3, nombre: 'Michael', imagen: 'https://image.tmdb.org/t/p/original/1qA0Lvqgj6KuHi562GBybwfCKYH.jpg', año: 2026,
     sinopsis: 'Narra la vida de Michael Jackson más allá de la música...',
     director: 'Antoine Fuqua', calificacion: 5}
];