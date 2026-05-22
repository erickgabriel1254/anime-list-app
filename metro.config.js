const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// expo-sqlite web uses a WASM file (wa-sqlite.wasm) for its SQLite implementation.
// Metro needs to treat .wasm as a binary asset instead of trying to parse it as JS.
config.resolver.assetExts.push('wasm');

module.exports = config;
