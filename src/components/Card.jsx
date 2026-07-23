export default function Card({ pokemon, onClick }) {
    function handlePointerDown(e) {
        if (e.pointerType === 'touch') e.preventDefault();
        onClick(pokemon.id);
    }

    return (
        <div className="card" onPointerDown={handlePointerDown}>
            <img src={pokemon.image} alt={pokemon.name} />
            <h3>{pokemon.name}</h3>
            <p>Type: {pokemon.types}</p>
        </div>
    );
}
