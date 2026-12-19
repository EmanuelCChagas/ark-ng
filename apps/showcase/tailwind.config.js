import arkTailwindPlugin from '../../packages/ark-ng/dist/fesm2022/ark-ng-tailwind.mjs';

export default {
    darkMode: ['selector', '[class="ark-dark"]'],
    content: ['./components/**/*.{html,ts,scss,css}', './doc/**/*.{html,ts,scss,css}', './pages/**/*.{html,ts,scss,css}', './index.html'],
    plugins: [arkTailwindPlugin],
    theme: {
        screens: {
            sm: '576px',
            md: '768px',
            lg: '992px',
            xl: '1200px',
            '2xl': '1920px'
        }
    }
};
