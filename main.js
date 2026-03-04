
import express from 'express';
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Bienvenido')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

app.get('/saludo', (req, res) => {
    res.json({ hola: 'Hola Mundo!' });
})
//b. /aprendices → Mensaje descriptivo sobre la gestión de aprendices.
//c. /programas → Mensaje descriptivo sobre los programas de formación.
app.get('/aprendices', (req, res) => {
    res.json([
        { id: 1, nombre: 'Juan Pérez', edad: 25, programa: 'Programación' },
        { id: 2, nombre: 'María Gómez', edad: 30, programa: 'Diseño Gráfico' },
        { id: 3, nombre: 'Carlos Rodríguez', edad: 28, programa: 'Marketing Digital' }

    ]);     
})

app.get('/programas', (req, res) => {
    res.json([
        { id: 1, nombre: 'Programación', duracion: '6 meses' },
        { id: 2, nombre: 'Diseño Gráfico', duracion: '4 meses' },
        { id: 3, nombre: 'Marketing Digital', duracion: '5 meses' }
    ]);
})