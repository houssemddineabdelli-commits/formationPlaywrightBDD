module.exports = {
    default: {
        paths: ['src/features/**/*.feature'],

        require: [
            'src/hooks/hooks.ts',
            'src/steps/**/*.ts',
            'src/support/pageFixture.ts'

        ],

        requireModule: ['ts-node/register'],
        format: [
            'progress-bar',
            'allure-cucumberjs/reporter',
            ['json', 'rapports/cucumber-report.json'],
            ['html', 'rapports/cucumber-report.html']
        
        ],

        tags: '@connexionValide',
        formatOptions: { snippetInterface: 'async-await' },
    }
}