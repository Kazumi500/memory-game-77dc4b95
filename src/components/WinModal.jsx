export default function WinModal({ score, bestScore, onPlayAgain }) {
    return (
        <div className="modal-overlay" onPointerDown={onPlayAgain}>
            <div className="modal-content win" onPointerDown={(e) => e.stopPropagation()}>
                <h2>🎉 You Win!</h2>
                <p>You remembered all Pokemon!</p>
                <p>Score: <strong>{score}</strong></p>
                <p>Best: <strong>{bestScore}</strong></p>
                <button onPointerDown={onPlayAgain}>Play Again</button>
            </div>
        </div>
    );
}
