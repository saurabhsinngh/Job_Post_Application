const express = require('express');
const sequelize  = require('./database/connection');
const commonConfig = require('./config/common');
const {apiAuthValidator} = require('./middleware/authValidator/index');
const indexRouter = require('./routes/index');
const loggerMiddleware = require('./middleware/logger/loggerMiddleware');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
app.use(cors());

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// index route
app.get('/', (req, res) => {
    res.json({message: 'Success - Backend runs successfully.'});
});

// Use the Logger Middleware
app.use(loggerMiddleware);

//app.use('/crm/api/' + commonConfig.API_VERSION, apiAuthValidator.validateApiKey, indexRouter);
app.use('/api/' + commonConfig.API_VERSION, indexRouter);


// Catch 404 and forward to error handler
app.use(function(req, res, next) {
    res.status(404).json({status: false, message: '404! Not Found'});
});

// Error handler
app.use(function(err, req, res, next) {
    res.status(400).json({status: false, message: err.message || '400! Bad Request', errors: err.errors || err });
});

const PORT = process.env.PORT || 8989
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
