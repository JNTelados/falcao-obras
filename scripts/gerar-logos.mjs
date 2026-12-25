/**
 * Gera os PNG da marca a partir dos SVG de public/brand
 * (icones, favicon, logo para o Google e imagem de partilha).
 *
 * Uso: node scripts/gerar-logos.mjs
 */
import { createRequire } from 'node:module';
import { readFileSync, copyFileSync } from 'node:fs';
import path from 'node:path';

const req = createRequire(import.meta.url);
// O sharp vem com o Next; assim nao precisa de ser dependencia direta.
const sharp = createRequire(req.resolve('next/package.json'))('sharp');

const brand = (f) => path.join('public', 'brand', f);
const inner = (f) => readFileSync(brand(f), 'utf8').replace(/<\/?svg[^>]*>/g, '');
const falcao = inner('falcao.svg');
const logo = inner('logo.svg');

const icone = (lado) => {
  // Nos tamanhos minusculos o falcao ocupa quase tudo; nos grandes tem respiro.
  const m = lado <= 32 ? 0.03 : 0.13;
  const w = 512 * (1 - 2 * m);
  const h = (w * 1192) / 1612;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="${lado}" height="${lado}">
  <rect width="512" height="512" rx="${lado >= 180 ? 0 : 96}" fill="#fff"/>
  <svg x="${512 * m}" y="${(512 - h) / 2}" width="${w}" height="${h}" viewBox="70 60 1612 1192">${falcao}</svg></svg>`;
};

for (const lado of [16, 32, 180, 192, 512, 640]) {
  await sharp(Buffer.from(icone(lado))).png({ compressionLevel: 9 }).toFile(brand(`icon-${lado}.png`));
}
copyFileSync(brand('icon-180.png'), path.join('src', 'app', 'apple-icon.png'));
copyFileSync(brand('icon-192.png'), path.join('src', 'app', 'icon.png'));
copyFileSync(brand('icon-640.png'), path.join('public', 'og-icon.png'));

await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-120 -100 2792 1330" width="1396" height="665"><rect x="-120" y="-100" width="2792" height="1330" fill="#fff"/><svg width="2552" height="1090" viewBox="0 20 2552 1090">${logo}</svg></svg>`))
  .png({ compressionLevel: 9 }).toFile(brand('logo.png'));

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#fff7e8"/>
  <circle cx="905" cy="205" r="290" fill="#ffc72e"/>
  <svg x="70" y="78" width="800" height="342" viewBox="0 20 2552 1090">${logo}</svg>
  <rect y="506" width="1200" height="124" fill="#1f2f68"/>
  <rect y="498" width="1200" height="8" fill="#d0231f"/>
  <text x="70" y="582" font-family="Rockwell, Georgia, serif" font-weight="700" font-size="42" fill="#fff">Olho de falcão, mão de profissional.</text>
</svg>`;
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile(path.join('public', 'og-image.png'));
console.log('Logos geradas.');
