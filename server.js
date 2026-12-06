const express = require('express');
const path = require('path')
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    res.render('index')
})
app.get('/about', (req, res) => {
    res.render('about')
})
app.get('/menu', (req, res) => {
    res.render('menu')
})
app.get('/contact', (req, res) => {
    res.render('contact')
})
app.post('/form', (req, res) => {
    console.log(req.body);

    res.render('confirm', {
        name: req.body.name,
        cakeMessage: req.body.cakeMessage,
        date: req.body.date,
        flavour: req.body.flavour,
        phone: req.body.phone,
        email: req.body.email,
        address: req.body.address
    });
});

app.listen(port, '0.0.0.0', () => {
    console.log(`site is running at http://localhost:${port}`)
})