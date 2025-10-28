// src/Tarea.js
import React, { useState } from 'react';

function Tarea({ tarea, onDelete, onEdit, completada, onToggleCompletada, fecha }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editedText, setEditedText] = useState(tarea);

    const handleEditClick = () => setIsEditing(true);
    const handleSaveClick = () => {
        onEdit(editedText);
        setIsEditing(false);
    };

    return (
        <li style={{ marginBottom: '10px', listStyle: 'none', padding: '10px', border: '1px solid #ccc', borderRadius: '8px' }}>
            <input type="checkbox" checked={completada} onChange={onToggleCompletada} />
            {isEditing ? (
                <>
                    <input
                        type="text"
                        value={editedText}
                        onChange={(e) => setEditedText(e.target.value)}
                    />
                    <button onClick={handleSaveClick}>Guardar</button>
                </>
            ) : (
                <>
                    <span style={{ textDecoration: completada ? 'line-through' : 'none', marginLeft: '10px' }}>
                        {tarea}
                    </span>
                    <div style={{ fontSize: '0.8em', color: '#666' }}>
                        📅 {new Date(fecha).toLocaleDateString()}
                    </div>
                    <button onClick={onDelete}>Eliminar</button>
                    <button onClick={handleEditClick}>Editar</button>
                </>
            )}
        </li>
    );
}

export default Tarea;
