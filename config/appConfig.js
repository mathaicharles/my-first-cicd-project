
const appConfig = {
    environment: process.env.APP_ENV || 'LOCAL',
    appUrl: process.env.APP_URL || 'http://localhost:3000'
};

module.exports = appConfig;
