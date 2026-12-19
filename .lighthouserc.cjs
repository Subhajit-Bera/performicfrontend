// Keep the report private and compare the same templates across releases.
const origin = process.env.AUDIT_ORIGIN || 'http://localhost:3000';
module.exports = {
    ci: {
        collect: {
            url: ['/', '/universities', '/exams', '/courses'].map(path => origin + path),
            numberOfRuns: 3,
            settings: { onlyCategories: ['performance', 'accessibility', 'seo'] },
        },
        assert: {
            assertions: {
                'categories:seo': ['error', { minScore: 0.9 }],
                'categories:accessibility': ['warn', { minScore: 0.9 }],
                'categories:performance': ['warn', { minScore: 0.8 }],
            },
        },
        upload: { target: 'filesystem', outputDir: './.lighthouseci/reports' },
    },
};
