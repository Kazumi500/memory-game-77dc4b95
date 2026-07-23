export default function Modal({ pokemon, onPlayAgain }) {
    return (
        <div className="modal-overlay" onClick={onPlayAgain}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <img src={pokemon.image} alt={pokemon.name} />
                <h2>Game Over!</h2>
                <p>You already clicked <strong>{pokemon.name}</strong>!</p>
                <p>Score: {pokemon.score}</p>
                <button onClick={onPlayAgain}>Play Again</button>
            </div>
        </div>
    );
}
