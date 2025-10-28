import React, { useState } from 'react';
import { TextField, Button, Typography } from '@mui/material';

function TareaForm({ agregarTarea }) {
    const [texto, setTexto] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (texto.trim() === "") {
            setError("⚠️ La tarea no puede estar vacía.");
            return;
        }
        if (texto.length > 50) {
            setError("⚠️ La tarea es demasiado larga (máx. 50 caracteres).");
            return;
        }

        agregarTarea(texto);
        setTexto("");
        setError("");
    };

    return (
        <form onSubmit={handleSubmit} style={{ textAlign: 'center', marginBottom: 20 }}>
            <TextField
                label="Añadir tarea..."
                variant="outlined"
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                size="small"
                fullWidth
            />
            {error && (
                <Typography color="error" variant="body2" style={{ marginTop: 5 }}>
                    {error}
                </Typography>
            )}
            <Button
                type="submit"
                variant="contained"
                color="primary"
                style={{ marginTop: 10 }}
            >
                Agregar Tarea
            </Button>
        </form>
    );
}

export default TareaForm;
