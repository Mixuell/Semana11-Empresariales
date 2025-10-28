import React, { useState } from 'react';
import { Container, Typography, Paper } from '@mui/material';
import TareaForm from './TareaForm';
import ListaTareas from './ListaTareas';
import Filtros from './Filtros';

function App() {
  const [tareas, setTareas] = useState([]);
  const [filtro, setFiltro] = useState("Todas");
  const [ordenAscendente, setOrdenAscendente] = useState(true);

  const agregarTarea = (texto) => {
    const nuevaTarea = { texto, completada: false, fecha: new Date() };
    setTareas([...tareas, nuevaTarea]);
  };

  const eliminarTarea = (index) => {
    const nuevasTareas = [...tareas];
    nuevasTareas.splice(index, 1);
    setTareas(nuevasTareas);
  };

  const editarTarea = (index, nuevoTexto) => {
    const nuevasTareas = [...tareas];
    nuevasTareas[index].texto = nuevoTexto;
    setTareas(nuevasTareas);
  };

  const toggleCompletada = (index) => {
    const nuevasTareas = [...tareas];
    nuevasTareas[index].completada = !nuevasTareas[index].completada;
    setTareas(nuevasTareas);
  };

  const filtrarTareas = (filtro) => setFiltro(filtro);

  let tareasFiltradas = tareas;
  if (filtro === "Pendientes") {
    tareasFiltradas = tareas.filter(t => !t.completada);
  } else if (filtro === "Completadas") {
    tareasFiltradas = tareas.filter(t => t.completada);
  }

  tareasFiltradas = tareasFiltradas.sort((a, b) =>
    ordenAscendente ? a.fecha - b.fecha : b.fecha - a.fecha
  );

  return (
    <Container maxWidth="sm" style={{ marginTop: 40 }}>
      <Paper style={{ padding: 20, borderRadius: 12 }}>
        <Typography variant="h4" align="center" gutterBottom>
          📝 Lista de Tareas
        </Typography>
        <TareaForm agregarTarea={agregarTarea} />
        <Filtros
          filtrarTareas={filtrarTareas}
          ordenAscendente={ordenAscendente}
          setOrdenAscendente={setOrdenAscendente}
        />
        <ListaTareas
          tareas={tareasFiltradas}
          eliminarTarea={eliminarTarea}
          editarTarea={editarTarea}
          toggleCompletada={toggleCompletada}
        />
      </Paper>
    </Container>
  );
}

export default App;
