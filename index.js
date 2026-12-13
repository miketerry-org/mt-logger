// index.js:

"use strict";

class Logger {
  _transports = [];

  constructor(transports = []) {
    if (transports.length > 0) {
      this._transports = [...transports];
    } else {
      this._transports.push(console);
    }
  }

  debug(...args) {
    this._transports.forEach((transport) => {
      transport.debug(...args);
    });
  }

  error(...args) {
    this._transports.forEach((transport) => {
      transport.error(...args);
    });
  }

  info(...args) {
    this._transports.forEach((transport) => {
      transport.info(...args);
    });
  }

  warn(...args) {
    this._transports.forEach((transport) => {
      transport.warn(...args);
    });
  }
}

module.exports = { Logger };
