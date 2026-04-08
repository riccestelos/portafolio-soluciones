const express = require('express');
const router = express.Router();
const { readSolutions, writeSolutions, ensureDb } = require('../models/db');

ensureDb();

router.get('/', (req, res) => {
  const solutions = readSolutions().sort((a, b) => b.id - a.id);
  res.json(solutions);
});

router.get('/:id', (req, res) => {
  const solutions = readSolutions();
  const solution = solutions.find((item) => item.id === Number(req.params.id));

  if (!solution) {
    return res.status(404).json({ error: 'Solución no encontrada' });
  }

  res.json(solution);
});

router.post('/', (req, res) => {
  const { nombre, icono, imagen, categoria, descripcion_corta, caso_uso, beneficios } = req.body;

  if (!nombre || !icono || !categoria || !descripcion_corta || !caso_uso) {
    return res.status(400).json({ error: 'Faltan campos obligatorios' });
  }

  const solutions = readSolutions();
  const nextId = solutions.length ? Math.max(...solutions.map((item) => item.id)) + 1 : 1;
  const now = new Date().toISOString();

  const newSolution = {
    id: nextId,
    nombre,
    icono,
    imagen: imagen || '',
    categoria,
    descripcion_corta,
    caso_uso,
    beneficios: beneficios || '',
    created_at: now,
    updated_at: now
  };

  solutions.push(newSolution);
  writeSolutions(solutions);

  res.status(201).json({ id: newSolution.id, message: 'Solución creada correctamente' });
});

router.put('/:id', (req, res) => {
  const { nombre, icono, imagen, categoria, descripcion_corta, caso_uso, beneficios } = req.body;

  if (!nombre || !icono || !categoria || !descripcion_corta || !caso_uso) {
    return res.status(400).json({ error: 'Faltan campos obligatorios' });
  }

  const solutions = readSolutions();
  const index = solutions.findIndex((item) => item.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ error: 'Solución no encontrada' });
  }

  solutions[index] = {
    ...solutions[index],
    nombre,
    icono,
    imagen: imagen || '',
    categoria,
    descripcion_corta,
    caso_uso,
    beneficios: beneficios || '',
    updated_at: new Date().toISOString()
  };

  writeSolutions(solutions);
  res.json({ message: 'Solución actualizada correctamente' });
});

router.delete('/:id', (req, res) => {
  const solutions = readSolutions();
  const filtered = solutions.filter((item) => item.id !== Number(req.params.id));

  if (filtered.length === solutions.length) {
    return res.status(404).json({ error: 'Solución no encontrada' });
  }

  writeSolutions(filtered);
  res.json({ message: 'Solución eliminada correctamente' });
});

module.exports = router;
