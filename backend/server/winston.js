const winston = require('winston');

const loggers = new (winston.Logger)({
    transports: [
        new (winston.transports.Console)({
            //json: true,
            timestamp: true,
            showLevel: true,
            colorize: true
        })
        /*new(winston.transports.File)({
            //level: 'warn',
            timestamp: true,
            showLevel: true,
            filename: 'test.log',
            json: true
        })*/
    ]
});

module.exports = { loggers };