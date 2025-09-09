const express = require('express');
const app = express();
const dotenv = require('dotenv');
const path = require('path');
const cors = require('cors');
const connectDatabase = require('./config/connectDatabase');

app.use(express.json());

dotenv.config({path : path.join(__dirname, 'config', 'config.env')});

const PORT = process.env.PORT || 8000;

const productRoutes = require('./routes/product');
const order = require('./routes/order');


connectDatabase();  

app.use(cors());
app.use('/api/v1/products', productRoutes);
app.use('/api/v1/orders', order);
app.use('/images', express.static(path.join(__dirname, 'public/images')));



app.listen(8000, () => {
    console.log("Server is running on port 8000");
});

module.exports = app;