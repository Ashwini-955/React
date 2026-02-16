import { useState } from "react";

export default function Player({ name, symbol, isActive }) {
    const [playerName, setPlayerName] = useState(name);
    const [isEditing, setIsEditing] = useState(false);

    function handleEdit() {
        setIsEditing(!isEditing);
    }

    function handleChange(e) {
        setPlayerName(e.target.value);
    }

    let editedName = <span className="player-name">{playerName}</span>;
    if (isEditing) {
        editedName = <input type="text" required value={playerName} onChange={handleChange} />;
    }

    return (
        <li className={isActive ? "active-player" : ""}>
            <span>
                {editedName}
                <span className="player-symbol">{symbol}</span>
            </span>
            <button onClick={handleEdit}>{isEditing ? "Save" : "Edit"}</button>
        </li>
    );
}