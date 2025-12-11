const express = require('express');
const path=require('path')
const cors = require('cors');
const courseRoute = require('./routes/courseRoute');

const app = express();
app.use(cors());
app.use(express.json());


//courses route
app.use('/courses', courseRoute)
app.use('/images', express.static(path.join(__dirname, 'assets')));


app.listen('8080', () => {
  console.log("server started at: http://localhost:8080")
})