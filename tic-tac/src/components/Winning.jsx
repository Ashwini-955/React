export default function Winning({ winner, isDraw, onRematch }) {
    // show modal for either a winner or a draw
    if (!winner && !isDraw) return null;

    const title = isDraw ? "No Winner — It's a Draw" : `🎉 Player ${winner} Won! 🎉`;
    const message = isDraw ? "Good game — nobody won this round." : "Congratulations on your victory!";

    function handleRematchClick() {
        if (onRematch) onRematch();
        // ensure a fresh state / route for a clean new game
        try { window.location.reload(); } catch (e) { /* ignore */ }
    }

    return (
        <div className="winning-overlay">
            <div className="winning-modal">
                <h1>{title}</h1>
                <p>{message}</p>
                <button className="rematch-btn" onClick={handleRematchClick}>
                    Play Again
                </button>
            </div>
        </div>
    );
}
