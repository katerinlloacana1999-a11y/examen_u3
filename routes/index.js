import React from 'react';
import { Routes, Route } from 'react-router-dom';
import {
  Inicio,
  Registro_estudiantes,
  Gestion_estudiantes,
} from '../components';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Inicio/>} />
      <Route path="/login" element={<Registro_estudiantes />} />
      <Route path="/register" element={<Gestion_estudiantes />} />
    </Routes>
  );
};

export default AppRoutes;

