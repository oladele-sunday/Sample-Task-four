import express from 'express';
import usersRoutes from './routes/users.js';
const app = express();
const PORT = 3000;
const localhost = 'http://127.0.3.5';
app.set('view engine', 'ejs');
// Home route
app.get('/', (req, res) => {
    //logic to handle the request
    if (true) {
        res.send('Welcome to our Express.js server!, This Backend Class');
    } else {
        res.send('Welcome to our Express.js server!, This Backend Class');
    }

});
app.get('/about', (req, res) => {
    res.json({ message: 'About Us', description: 'This is a sample Express.js app' });
});
app.get('/contact', (req, res) => {
    res.status(200).json({ message: 'Contact Us', email: 'contact@example.com' });
});

app.get('/user', (req, res) => {
    res.render('index', { username: 'JohnDoe', email: 'johndoe@example.com' });
});


// Use the users routes

app.use('/users', usersRoutes);

// Start the server
app.listen(PORT, () => {
    console.log(`Server running at ${localhost}:${PORT}`);
});
