const express = require('express');
const path = require('path');
const app = express();
const port = 4000;

// Configuración del motor de plantillas EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Servir archivos estáticos (CSS, imágenes, JS del cliente) desde la carpeta 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Importar las rutas
const indexRouter = require('./routes/index');
app.use('/', indexRouter);

app.listen(port, () => {
  console.log(`🚀 Portfolio funcionando en http://localhost:${port}`);
});



module.exports = app;