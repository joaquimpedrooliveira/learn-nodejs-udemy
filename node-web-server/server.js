const express = require('express');
const fs = require('fs');

const port = process.env.PORT || 3000;

const app = express();

app.set('view engine', 'ejs');

app.use((req, res, next) => {
    let now = new Date().toString();
    let log = `${now}: ${req.method} ${req.url}`;
    console.log(log);
    fs.appendFile('server.log', log + '\n', (err) => {
        if (err) {
            console.log('Unable to append to server.log');
        }
    });
    next();
});

// app.use((req, res, next) => {
//     res.render('maintenance', {
//         pageTitle: 'Oooops!',
//     })
// });

app.use(express.static(__dirname + '/public'));

app.locals.getCurrentYear = () => new Date().getFullYear();
app.locals.screamIt = (text) => text.toUpperCase();

app.get('/', (req, res) => {
    res.render('home', {
        pageTitle: 'Home Page',
        welcomeMessage: 'Welcome!'
    })
});

app.get('/about', (req, res) => {
    res.render('about', {
        pageTitle: 'About Page',
    });
})

app.get('/projects', (req, res) => {
    res.render('projects', {
        pageTitle: 'Projects Page',
    });
})

app.get('/bad', (req, res) => {
    res.send({
        errorMessage: 'Error handling request'
    });
})

app.listen(port, () => {
    console.log(`Server is up in port ${port}`);
}) ;