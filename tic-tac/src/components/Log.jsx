export default function Log({ turns }) {
    return (
        <div id="game-log">
            <h3>Game Log</h3>
            <ol>
                {turns.map(turn => (
                    <li key={`${turn.square.row}-${turn.square.cell}`}>
                        <strong>Player {turn.player}</strong> played at Row {turn.square.row}, Column {turn.square.cell}
                    </li>
                ))}
            </ol>
        </div>
    );
}