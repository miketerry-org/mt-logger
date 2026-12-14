// index.js:

"use strict";

const { Logger } = require("./lib/logger.js");
const { ConsoleLogTransport } = require("./lib/console-log-transport");
const { CSVLogTransport } = require("./lib/csv-log-transport");

const log = new Logger([new CSVLogTransport("output.log")]);
log.info("label1", "msg1,msg2");
module.exports = { Logger, ConsoleLogTransport, CSVLogTransport };
