const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors({
    origin: 'http://localhost:5500'
}));
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'Animales'
});

connection.connect();
app.delete('/animales/:id', (req, res)=>{
    connection.query(`DELETE FROM animales WHERE id=${req.params.id}`, (err, rs, md) => {
        res.status(200).json({msg: `Animal con id ${req.params.id} eliminado.`});
    });
});
app.get('/animales', (req, res) => {
    connection.query('SELECT * FROM animales;', (err, rs, md) => {
        res.status(200).json(rs);
    });
});
app.get('/animales/:id', (req, res) => {
    connection.query(`SELECT * FROM animales WHERE id=${req.params.id};`, (err, rs, md) => {
        res.status(200).json(rs);
    });
});
app.post(('/animales'), (req, res) =>{
    const {nombre, especie, familia, orden, clase, peso} = req.body;
    connection.query(`INSERT INTO animales(nombre, especie, familia, orden, clase, peso) VALUES ('${nombre}', '${especie}', '${familia}', '${orden}', '${clase}', ${peso});`, (err, rs, md) =>{
        res.status(200).json({msg: 'Tabla actualizada!'});
    });
});
app.listen(3000, () => console.log('Server Funcionando...'));