export default {
    content: ['./index.html', './src/**/*.{ts,tsx}'],
    theme: {
        extend: {
            boxShadow: {
                glass: '0 20px 50px rgba(6,22,49,0.25)',
            },
            backgroundImage: {
                'glass-grid': 'radial-gradient(circle at 0 0, rgba(255,255,255,0.16), transparent 35%), radial-gradient(circle at 100% 0, rgba(0,255,123,0.14), transparent 32%), radial-gradient(circle at 50% 90%, rgba(255,255,255,0.08), transparent 30%)'
            },
            colors: {
                fern: '#1f6f36',
                mint: '#7fffd4',
                slate: '#141821',
                smoke: '#202634',
            }
        }
    },
    plugins: [],
};