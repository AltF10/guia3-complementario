import styles from "../styles/galeria-peliculas.module.css";


interface SinopsisProps {
    sinopsis: string; 
    director: string; 
    calificacion: number;
    onClose: () => void; 
}

const SinopsisModal = ({ sinopsis, director, calificacion, onClose }: SinopsisProps): JSX.Element => {
    return (
        <div className = {styles['modal-overlay']} onClick = {onClose}>
            <div className = {styles['modal-content']} onClick = {(e) => e.stopPropagation()}>
            <button className = {styles['modal-close-button']} onClick = {onClose}>Cerrar ✕</button>
            <div className = {styles['modal-header']}>
            <h3 className = {styles['modal-title']}>Detalles de la película</h3>
            </div>
            <hr/>
            <div className = {styles['modal-body']}>
            <p><strong>Sinopsis:</strong> {sinopsis}</p>
            <hr/>
            <p><strong>Director:</strong> {director}</p>
            <hr/>
            <p><strong>Calificación:</strong> {'⭐'.repeat(calificacion)}</p>
            </div>
        </div>
    </div>
    );
}

export default SinopsisModal; 