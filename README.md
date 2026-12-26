# Mahakal Mobile Accessories — Website

React + Vite (JavaScript, CSS3), official React Bits **LineSpiral** (WebGL 2), Lucide icons.

## Bina install ke dekhna (quick preview)
ZIP extract karein aur `preview.html` ko Chrome mein double-click karein.
(Photos ke liye internet chahiye.)

## Project chalana
1. Node.js LTS install karein: https://nodejs.org
2. Is folder mein terminal kholein:
   ```
   npm install
   npm run dev
   ```
3. Browser mein dikhaya gaya address kholein (usually http://localhost:5173).

## Publish karna
```
npm run build
npm run preview   # check karne ke liye
```
- **Netlify (sabse aasaan):** https://app.netlify.com/drop par `dist` folder drag karein.
- **Vercel:** project GitHub par daalein, import karein. Build `npm run build`, output `dist`.
- Node ke bina: `preview.html` ki copy ka naam `index.html` rakhein aur use ek alag folder mein
  daal kar Netlify Drop par daal dein. (Ye snapshot hai; code badalne par update nahi hota.)

## Badlav karna
| Kya | Kahan |
|---|---|
| Phone, address, hours, Instagram | `src/data/business.js` (address/phone `index.html` mein bhi) |
| Logo | `public/images/logo.png` rakhein, phir `business.js` mein `logo: 'images/logo.png'` |
| Photos | `public/images/` mein file, phir `src/data/images.js` mein path |
| Products / text | `src/data/content.js` |
| Spiral settings | `src/components/Background.jsx` |

Note: `preview.html` in badlavon se update nahi hota.

## LineSpiral
`src/components/LineSpiral/` mein official React Bits repository (github.com/DavidHDev/react-bits)
ki JS + CSS files bina kisi badlaav ke hain (license saath mein hai: MIT + Commons Clause).
Ye wahi component hai jo `npx shadcn@latest add @react-bits/LineSpiral-JS-CSS` deta hai.
Dobara command chalane ki zaroorat nahi.

Performance: poori site par ek hi WebGL canvas hai; phones par 1x resolution; tab hidden hone par
animation ruk jaati hai; "reduce motion" on ho to static frame; WebGL 2 na ho to gradient fallback.

## Photos
Unsplash ki free photos (https://unsplash.com/license) — sirf udaharan ke liye. Jaldi hi apni dukaan
ki asli photos lagayein.
