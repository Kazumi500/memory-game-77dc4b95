export default function GameMessage({ message, onPlayAgain }) {
    if (!message) return null;
    return (
        <div className="message">
            <p>
                {message} <button onClick={onPlayAgain}>Play Again</button>
            </p>
        </div>
    );
}
