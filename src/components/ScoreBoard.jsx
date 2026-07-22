export default function ScoreBoard({ score, bestScore }) {
    return (
        <div className="scores">
            <span>Score: {score}</span>
            <span>Best: {bestScore}</span>
        </div>
    );
}
