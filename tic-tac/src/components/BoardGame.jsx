const initialBoard = [
    [null, null, null],
    [null, null, null],
    [null, null, null]
];

export default function BoardGame({ onselectSquare, turns }) {
    let gameBoard = initialBoard.map(row => [...row]);
    
    for (let turn of turns) {
        const { square, player } = turn;
        const { row, cell } = square;
        gameBoard[row][cell] = player;
    }

    return (
        <ol id="game-board">
            {gameBoard.map((row, rowIndex) => (
                <li key={`row-${rowIndex}`}>
                    <ol>
                        {row.map((playerSymbol, cellIndex) => (
                            <li key={`cell-${rowIndex}-${cellIndex}`}>
                                <button 
                                    onClick={() => onselectSquare(rowIndex, cellIndex)}
                                    disabled={playerSymbol !== null}
                                >
                                    {playerSymbol}
                                </button>
                            </li>
                        ))}
                    </ol>
                </li>
            ))}
        </ol>
    );
}