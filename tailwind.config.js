/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        jjin_nong_jang: {
          tangerine:  '#f26e22',  // 메인 브랜드 컬러 (귤빛)
          leaf:       '#91c13e',  // 보조 컬러 (연두)
          background: '#fbfaf5',  // 메인 배경 (아이보리)
          surface:    '#f4efe6',  // 카드 배경 (따뜻한 베이지)
          textMain:   '#2d2926',  // 주 텍스트 (짙은 브라운)
          textSub:    '#706b67',  // 보조 텍스트 (소프트 브라운)
        }
      },
      fontFamily: {
        sans: ['Pretendard', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      }
    },
  },
  plugins: [],
}
