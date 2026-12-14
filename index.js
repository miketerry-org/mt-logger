// index.js:

"use strict";

const { Logger } = require("./lib/logger.js");
const { ConsoleLogTransport } = require("./lib/console-log-transport");

module.exports = { Logger, ConsoleLogTransport };
