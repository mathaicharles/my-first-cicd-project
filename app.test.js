const greetUser = require('./app');

describe('Greeting Function Tests', () => {
    test('Should return a welcome message', () => {
        const result = greetUser('SDET');
        expect(result).toBe('Hello from Jenkins CI, Developer!');
    });

    test('Should work with another name', () => {
        const result = greetUser('Charles');
        expect(result).toBe('Hello from Jenkins CI, Charles!');
    });
});