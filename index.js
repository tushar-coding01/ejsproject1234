const express = require('express');
const path = require ('path');
const connect = require('./connection');
const user = require('./routes/user');
const student = require('./routes/student');
const app = express();
app.use(express.urlencoded({extended: true}));
app.use(user);
app.use(student);
app.use("/student", student);

connect();
app.use(express.json())
app.set('view engine', 'ejs');
app.set('views', path.resolve('./views'));

// index => routes => views => models => controllers
//   ||
// connection
// npm i bcrypt for password encryption

app.listen(3000, (err) => {
    if (err){
        console.log(err);
    } else {
        console.log("Server is running on Port 3000");
    }
})