/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary brand colors
        primary: '#f97316',           // Vibrant Orange
        primaryHover: '#ea580c',      // Deep Orange
        primaryLight: '#ffedd5',      // Light Orange
        
        // Secondary colors (complementary warm tones)
       secondary: '#f97316',         // Orange 500 (clean & modern)
secondaryHover: '#ea580c',    // Orange 600 (deeper hover)

        
        // Backgrounds
        lightBg: '#fffbf5',           // Warm white
        cardBg: '#ffffff',            // Pure white
        
        // Borders
        borderLight: '#fed7aa',       // Light orange tint
        borderGray: '#e5e7eb',        // Neutral gray
        
        // Accents
        accent: '#fb923c',            // Coral
        accentLight: '#fbbf24',       // Golden Yellow (warm accent)
        accentDark: '#c2410c',        // Dark Orange
        
        success: '#10b981',           // Green
        warning: '#fbbf24',           // Yellow
        error: '#ef4444',             // Red
        
        // Text
        textPrimary: '#1f2937',       // Dark gray
        textSecondary: '#6b7280',     // Medium gray
        textMuted: '#9ca3af',         // Light gray
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 15px rgba(249, 115, 22, 0.1)',
        'medium': '0 4px 25px rgba(249, 115, 22, 0.15)',
        'large': '0 10px 40px rgba(249, 115, 22, 0.2)',
      }
    },
  },
  plugins: [],
}