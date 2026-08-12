const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// Configuro conexioon
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT),
});

app.get('/cartas', async (req, res) => {
  const { nombre, tipo } = req.query;

  try {
    let query = 'SELECT * FROM cartas';
    let values = [];

    // si filtro por tipo
    if (tipo) {
      query += ' WHERE tipo = $1 ORDER BY id ASC';
      values = [tipo];
    }

    // si filtro por nombre (y NO por tipo)
    else if (nombre) {
      query += ' WHERE LOWER(nombre) LIKE LOWER($1) ORDER BY id ASC';
      values = [`%${nombre}%`];
    }

    // si no hay filtros → todas las cartas
    else {
      query += ' ORDER BY id ASC';
    }

    const result = await pool.query(query, values);
    res.json(result.rows);

  } catch (err) {
    console.error('Error al obtener cartas:', err);
    res.status(500).send('Error al obtener cartas');
  }
});

// obtener lista de tipos distintos
app.get('/tipos', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT DISTINCT tipo FROM cartas ORDER BY tipo ASC'
    );
    res.json(result.rows); // [{ tipo: 'Agua' }, { tipo: 'Fuego' }, ...]
  } catch (err) {
    console.error('Error al obtener tipos:', err);
    res.status(500).send('Error al obtener tipos');
  }
});


const PORT = process.env.PORT || 5000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
  });
}

module.exports = app;
