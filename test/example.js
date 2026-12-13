// example.js:

"use strict";

const { Logger } = require("../index.js");

const logger = new Logger([console]);

logger.info("info");
