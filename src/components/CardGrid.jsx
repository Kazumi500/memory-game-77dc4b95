import Card from "./Card";

export default function CardGrid({ cards, onCardClick }) {
    return (
        <div className="grid">
            {cards.map((c) => (
                <Card key={c.id} pokemon={c} onClick={onCardClick} />
            ))}
        </div>
    );
}
