// Safe util polyfill that prevents TypeError
const util = require("util");

// Store original functions
const originalPromisify = util.promisify;
const originalCallbackify = util.callbackify;

// Override promisify with safe version
util.promisify = function safePromisify(original) {
  // If not a function, return a no-op promise function
  if (typeof original !== "function") {
    return function () {
      return Promise.resolve();
    };
  }
  // Otherwise use original promisify
  return originalPromisify.call(this, original);
};

// Override callbackify with safe version
util.callbackify = function safeCallbackify(original) {
  // If not a function, return a no-op callback function
  if (typeof original !== "function") {
    return function () {
      const callback = arguments[arguments.length - 1];
      if (typeof callback === "function") {
        setImmediate(callback, null, undefined);
      }
    };
  }
  // Otherwise use original callbackify
  return originalCallbackify.call(this, original);
};

module.exports = util;
