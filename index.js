// index.js:

"use strict";

const { Logger } = require("./lib/logger.js");
const { ConsoleLogTransport } = require("./lib/console-log-transport");
const { CSVLogTransport } = require("./lib/csv-log-transport");
const { MongoDBLogTransport } = require("./lib/mongodb-log-transport");

module.exports = {
  Logger,
  ConsoleLogTransport,
  CSVLogTransport,
  MongoDBLogTransport,
};
