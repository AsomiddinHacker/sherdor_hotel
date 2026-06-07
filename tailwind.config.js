const config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#020617',
        'midnight-50': '#0a1628',
        'midnight-100': '#0d1f3c',
        gold: '#FACC15',
        'gold-dark': '#CA8A04',
        silk: '#C4A882',
      },
      boxShadow: {
        'gold-sm': '0 14px 40px rgba(250, 204, 21, 0.18)',
        'gold-glow': '0 0 25px rgba(250, 204, 21, 0.35)',
        glass: '0 18px 45px rgba(0, 0, 0, 0.24)',
      },
      animation: {
        'pulse-gold': 'pulseGold 2.8s ease-in-out infinite',
      },
      keyframes: {
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(250, 204, 21, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(250, 204, 21, 0.7)' },
        },
      },
    },
  },
  plugins: [],
};

module.exports = config;
