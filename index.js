const express = require('express');
const mysql = require('mysql2');

const app = express();
app.use(express.json());


const conexion = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'api_clientes'
});


conexion.connect((err) => {
  if (err) {
    console.log('Error de conexión:', err);
    return;
  }
  console.log('Conectado a MySQL');
});


app.get('/', (req, res) => {
  res.send('API funcionando ');
});



app.get('/clientes', (req, res) => {
  const sql = 'SELECT * FROM cliente';
  conexion.query(sql, (err, resultados) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.json(resultados);
  });
});



app.post('/clientes', (req, res) => {
  const { nombre, email, telefono } = req.body;

  const sql = 'INSERT INTO cliente (nombre, email, telefono) VALUES (?, ?, ?)';

  conexion.query(sql, [nombre, email, telefono], (err, resultado) => {
    if (err) {

      if (err.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({ error: 'El email ya existe' });
      }
      return res.status(500).json(err);
    }
    res.json({ mensaje: 'Cliente creado' });
  });
});



app.put('/clientes/:id', (req, res) => {
  const { id } = req.params;
  const { nombre, email, telefono } = req.body;

  const sql = 'UPDATE cliente SET nombre=?, email=?, telefono=? WHERE id_cliente=?';

  conexion.query(sql, [nombre, email, telefono, id], (err, resultado) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.json({ mensaje: 'Cliente actualizado' });
  });
});



app.delete('/clientes/:id', (req, res) => {
  const { id } = req.params;

  const sql = 'DELETE FROM cliente WHERE id_cliente=?';

  conexion.query(sql, [id], (err, resultado) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.json({ mensaje: 'Cliente eliminado' });
  });
});



app.listen(3000, () => {
  console.log('Servidor corriendo en puerto 3000');
});