const logoGenerico = `data:image/svg+xml,${encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="320" height="180" viewBox="0 0 320 180">
    <rect width="320" height="180" rx="24" fill="#dc2626" />
    <circle cx="160" cy="90" r="62" fill="#ffffff" fill-opacity="0.14" />
    <text x="160" y="101" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-size="42" font-weight="800">XL</text>
  </svg>
`)}`

export const logosMarcas = {
  HP: 'https://upload.wikimedia.org/wikipedia/commons/9/97/HP_logo_1979.svg',
  Dell: 'https://upload.wikimedia.org/wikipedia/commons/4/48/Dell_Logo.svg',
  Positivo: 'https://images.seeklogo.com/logo-png/30/1/positivo-logo-png_seeklogo-306133.png',
  Asus: 'https://logodownload.org/wp-content/uploads/2014/09/asus-logo-0.png',
  'Xing Ling genérico': '/imagens/xing-ling.png',
}

export const obterLogoMarca = (marca) => logosMarcas[marca] || logoGenerico
