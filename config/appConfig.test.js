
const appConfig = require('./appConfig');

describe('Application Configuration Tests', () => {
    test('Should load the environment', () => {
        expect(appConfig.environment).toBeDefined();
    });

    test('Should load the application URL', () => {
        expect(appConfig.appUrl).toBeDefined();
    });
    test('Should use the configured environment', () => {
    expect(appConfig.environment).toBe(
        process.env.APP_ENV || 'LOCAL'
    );
    });
    test('Deliberately failing test - CI/CD practice', () => {
        expect(1).toBe(2);
});
});
