const { serveHTTP } = require('stremio-addon-sdk');
const addonInterface = require('./addon');

const port = Number(process.env.PORT) || 7001;

serveHTTP(addonInterface, { port, static: '/data/images' });
