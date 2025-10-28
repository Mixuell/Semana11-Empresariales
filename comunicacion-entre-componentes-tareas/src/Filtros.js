import React from 'react';
import { Button, Stack } from '@mui/material';

function Filtros({ filtrarTareas, ordenAscendente, setOrdenAscendente }) {
    return (
        <Stack direction="row" spacing={1} justifyContent="center" marginY={2}>
            <Button variant="contained" onClick={() => filtrarTareas("Todas")}>Todas</Button>
            <Button variant="contained" color="warning" onClick={() => filtrarTareas("Pendientes")}>Pendientes</Button>
            <Button variant="contained" color="success" onClick={() => filtrarTareas("Completadas")}>Completadas</Button>
            <Button
                variant="outlined"
                onClick={() => setOrdenAscendente(!ordenAscendente)}
            >
                {ordenAscendente ? "⬆️ Más antiguas primero" : "⬇️ Más nuevas primero"}
            </Button>
        </Stack>
    );
}

export default Filtros;
