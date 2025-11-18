const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');

const app = express();
const port = 3000;

app.use(cors());

app.use(express.static(path.join(__dirname, '..', 'frontend')));
app.use('/img', express.static(path.join(__dirname, '..', 'frontend', 'assets', 'img')));

// Configuración de conexión MySQL
const conexion = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'animatronic' // Reemplaza esto
});

conexion.connect(err => {
  if (err) {
    console.error('Error de conexión a MySQL:', err);
    return;
  }
  console.log('Conexión a MySQL exitosa');
});

// Ruta para obtener datos
app.get('/api/datos', (req, res) => {
  conexion.query('SELECT * FROM animatronic', (err, resultados) => {
    if (err) {
      console.error(err);
      res.status(500).send('Error al consultar la base de datos');
      return;
    }

    console.log("RESULTADOS ENVIADOS:", resultados);  // 👈 LOG IMPORTANTE
    res.json(resultados);
  });
});
// Ruta para servir el index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'frontend', 'index.html'));
});

app.listen(port, () => {
  console.log(`Servidor Express en http://localhost:${port}`);
});
