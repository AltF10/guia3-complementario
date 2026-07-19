"use client"; 

import { useState } from "react";
import Pelicula from "../components/pelicula_card";
import SinopsisModal from "../components/SinopsisCard"; 
import styles from "../styles/galeria-peliculas.module.css";
import { peliculasData, Pelicula as IPelicula } from "../data/pelicula_data"; 

export default function Home() {
  
  const [peliculaActiva, setPeliculaActiva] = useState<IPelicula | null>(null);

  return (
    <main className = {styles['main-container']}> 
      <div className = {styles['gallery-container']}>
        <h2 className = {styles['header-title']}>Cartelera de películas</h2>
        
        
        <div className = {styles['movie-grid']}>
          {peliculasData.map((peli) => (
            <Pelicula 
              key={peli.id_pelicula}
              nombre={peli.nombre}
              imagen={peli.imagen}
              año={peli.año}
              onSeleccionar={() => setPeliculaActiva(peli)} 
            />
          ))}
        </div>

        
        {peliculaActiva && (
          <SinopsisModal 
             sinopsis={peliculaActiva.sinopsis}
             director={peliculaActiva.director}
             calificacion={peliculaActiva.calificacion}
             onClose={() => setPeliculaActiva(null)} 
          />
        )}

      </div>
    </main>
  );
}