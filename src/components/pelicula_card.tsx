import styles from "../styles/galeria-peliculas.module.css";


interface PeliculaCardProps {
    nombre: string; 
    imagen: string; 
    año: number; 
    onSeleccionar: () => void; 
}
 
const Pelicula = ({ nombre, imagen, año, onSeleccionar }: PeliculaCardProps): JSX.Element => {
    return (
        
        <div className = {styles['movie-card']} onClick={onSeleccionar}> 
            <div className = {styles['movie-image-container']}>
                <img src={imagen} alt={nombre} className = {styles['movie-image']} />
            </div>
            <div className = {styles['movie-info']}>
            <h3 className = {styles['movie-title']}>{nombre}</h3>
            <p className = {styles['movie-year']}>{año}</p>
        </div>
        </div>
    );
}

export default Pelicula;