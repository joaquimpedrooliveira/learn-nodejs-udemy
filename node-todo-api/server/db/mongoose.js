const mongoose = require('mongoose');
const os = require('os');

mongoose.Promise = global.Promise;
mongoose.connect(process.env.MONGODB_URI, { runtimeAdapters: { os } });

module.exports = { mongoose };