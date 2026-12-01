
const appConfig = require('./appConfig');

describe('Application Configuration Tests', () => {
    test('Should load the environment', () => {
        expect(appConfig.environment).toBeDefined();
    });

    test('Should load the application URL', () => {
        expect(appConfig.appUrl).toBeDefined();
    });
});
