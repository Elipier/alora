const { getDefaultConfig } = require('expo/metro-config');
const path = require('node:path');

const config = getDefaultConfig(__dirname);

if (!config.resolver.assetExts.includes('wasm')) {
  config.resolver.assetExts.push('wasm');
}

if (process.env.NODE_ENV === 'production') {
  const devRoutesPath = path.resolve(
    __dirname,
    'src',
    'app',
    '(tabs)',
    'dev',
  );
  const escapedDevRoutesPath = devRoutesPath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  config.resolver.blockList.push(
    new RegExp(`^${escapedDevRoutesPath}[\\\\/].*`),
  );
}

const enhanceMiddleware = config.server.enhanceMiddleware;
config.server.enhanceMiddleware = (middleware, metroServer) => {
  const enhancedMiddleware = enhanceMiddleware
    ? enhanceMiddleware(middleware, metroServer)
    : middleware;

  return (req, res, next) => {
    res.setHeader('Cross-Origin-Embedder-Policy', 'credentialless');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
    return enhancedMiddleware(req, res, next);
  };
};

module.exports = config;
