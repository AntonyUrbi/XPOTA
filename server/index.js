const express = require('express');
const app = express();
const msql = require('mysql2');

const cors = require('cors');

app.use(cors());
app.use(express.json());

/*Conexión a la base de datos */
const db = msql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'xpologistics_db'
})
/*Rutas para la API */
app.post('/create', (req, res) => {
    const nombre = req.body.nombre;
    const descripcion = req.body.descripcion;
    const unidad = req.body.unidad;
    const categoria = req.body.categoria;
    const estado = req.body.estado;
    const query = 'INSERT INTO producto (nombre,descripcion,unidad,categoria,estado) VALUES (?, ?, ?, ?, ?)';
    db.query(query, [nombre, descripcion, unidad, categoria, estado], (err, result) => {
        if (err) {
            console.log(err);
        } else {
            res.send('Producto registrado exitosamente');
        }
    });
});
/*Obtener los productos registrados*/
app.get('/producto', (req, res) => {
    const query = 'SELECT * FROM producto';
    db.query(query, (err, result) => {
        if (err) {
            console.log(err);
        } else {
            res.send(result);
        }
    });
});
/*Actualizar un producto registrado*/
app.put('/update', (req, res) => {
    const producto_id = req.body.producto_id;
    const nombre = req.body.nombre;
    const descripcion = req.body.descripcion;
    const unidad = req.body.unidad;
    const categoria = req.body.categoria;
    const estado = req.body.estado;
    const query = 'UPDATE producto SET nombre=?, descripcion=?, unidad=?, categoria=?, estado=? WHERE producto_id=?';
    db.query(query, [nombre, descripcion, unidad, categoria, estado, producto_id], (err, result) => {
        if (err) {
            console.log(err);
        } else {
            res.send('Producto actualizado exitosamente');
        }
    });
});
/*Eliminar un producto registrado*/
app.delete('/delete/:id', (req, res) => {
    const producto_id = req.params.id;
    const query = 'DELETE FROM producto WHERE producto_id=?';
    db.query(query, producto_id, (err, result) => {
        if (err) {
            console.log(err);
        } else {
            res.send('Producto eliminado exitosamente');
        }
    });
});
/*Editar producto*/
app.put('/update', (req, res) => {
    const producto_id = req.body.producto_id;
    const nombre = req.body.nombre;
    const descripcion = req.body.descripcion;
    const unidad = req.body.unidad;
    const categoria = req.body.categoria;
    const estado = req.body.estado;
    const query = 'UPDATE producto SET nombre=?, descripcion=?, unidad=?, categoria=?, estado=? WHERE producto_id=?';
    db.query(query, [nombre, descripcion, unidad, categoria, estado, producto_id], (err, result) => {
        if (err) {
            console.log(err);
        } else {
            res.send('Producto actualizado exitosamente');
        }
    });
});

/*Confirmar conexión a la base de datos */
app.listen(3001, () => {
  console.log('Corriendo en el servidor 3001');
});
app.use(express.json());