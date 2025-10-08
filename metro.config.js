const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname, {
  isCSSEnabled: true,
});

// Add polyfills only for modules that are actually needed
config.resolver.extraNodeModules = {
  zlib: require.resolve("pako"),
  util: require.resolve("./util-safe.js"),
  crypto: require.resolve("crypto-js"),
  http: require.resolve("stream-http"),
  https: require.resolve("https-browserify"),
  events: require.resolve("events"),
  stream: require.resolve("stream-browserify"),
  buffer: require.resolve("buffer"),
  url: require.resolve("url-parse"),
};

module.exports = config;
