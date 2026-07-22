export async function fetchPokemonCards(count = 12) {
    const ids = Array.from({ length: 151 }, (_, i) => i + 1)
        .sort(() => Math.random() - 0.5)
        .slice(0, count);

    const results = await Promise.all(
        ids.map(async (id) => {
            const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
            const data = await res.json();
            return {
                id: data.id,
                name: data.name,
                image: data.sprites.front_default,
                types: data.types.map((t) => t.type.name).join(", "),
            };
        })
    );

    return shuffle(results);
}

function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}
