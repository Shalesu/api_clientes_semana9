const express = require('express');
const mysql = require('mysql2');
const app = express();

app.use(express.json());

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'api_clientes',
  port: 3306
});

connection.connect((err) => {
  if (err) {
    console.error('Error de conexión:', err);
    return;
  }
  console.log('Conectado a MySQL');
});


app.get('/clientes', (req, res) => {
  connection.query('SELECT * FROM clientes', (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json(err);
    }
    res.json(results);
  });
});


app.post('/clientes', (req, res) => {
  const { nombre, email, telefono } = req.body;

  if (!nombre || !email || !telefono) {
    return res.status(400).json({ error: 'Faltan datos' });
  }


  connection.query(
    'SELECT * FROM clientes WHERE email = ?',
    [email],
    (err, results) => {
      if (results.length > 0) {
        return res.status(409).json({ error: 'El email ya existe' });
      }

      connection.query(
        'INSERT INTO clientes (nombre, email, telefono) VALUES (?, ?, ?)',
        [nombre, email, telefono],
        (err, result) => {
          if (err) {
            console.error(err);
            return res.status(500).json(err);
          }
          res.json({ mensaje: 'Cliente creado' });
        }
      );
    }
  );
});


app.put('/clientes/:id', (req, res) => {
  const { id } = req.params;
  const { nombre, email, telefono } = req.body;

  connection.query(
    'UPDATE clientes SET nombre=?, email=?, telefono=? WHERE id_cliente=?',
    [nombre, email, telefono, id],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json(err);
      }
      res.json({ mensaje: 'Cliente actualizado' });
    }
  );
});


app.delete('/clientes/:id', (req, res) => {
  const { id } = req.params;

  connection.query(
    'DELETE FROM clientes WHERE id_cliente=?',
    [id],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json(err);
      }
      res.json({ mensaje: 'Cliente eliminado' });
    }
  );
});


app.listen(3000, () => {
  console.log('Servidor corriendo en puerto 3000');
});