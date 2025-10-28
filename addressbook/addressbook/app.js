var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var personsRouter = require('./routes/persons');

var app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.use('/', indexRouter);
app.use('/persons', personsRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  res.status(404).send({error: "Not found"});
});

module.exports = app;
