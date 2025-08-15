const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Configurar archivos estáticos
app.use(express.static('public'));

// Configurar motor de plantillas para archivos HTML
app.use(express.static('views'));

// Rutas principales
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/politica-de-privacidad', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'politica.html'));
});

app.get('/terminos-del-servicio', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'terminos.html'));
});

app.get('/eliminar-datos', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'eliminar.html'));
});

// Redirecciones alternativas
app.get('/politica', (req, res) => {
    res.redirect('/politica-de-privacidad');
});

app.get('/terminos', (req, res) => {
    res.redirect('/terminos-del-servicio');
});

app.get('/eliminar', (req, res) => {
    res.redirect('/eliminar-datos');
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en puerto ${PORT}`);
});
