require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require("./config/db.js");

// Routes
const userRoute = require('./routes/authRoute.js');

connectDB();
const PORT = process.env.PORT || 8080;

const app = express();

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
    res.send("Backend is working...");
});

app.use('/api/auth', userRoute);


app.listen(PORT, () => {
    console.log(`App is listening to the port : ${PORT}`);
});