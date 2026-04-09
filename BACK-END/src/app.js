const express = require('express');
const cors = require('cors');
const orderRoutes = require('./routes/orderRoutes.js');
const itemRoutes = require('./routes/itemRoutes.js');
const clientRoutes = require('./routes/clientRoutes.js');

const app = express();

app.use(cors());
app.use(express.json());

// Rotas
app.use('/api/orders', orderRoutes);
app.use('/api/items', itemRoutes);
app.use('/api/clients', clientRoutes);

module.exports = app;