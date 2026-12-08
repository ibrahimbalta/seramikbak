/**
 * Removes data that was scraped from the third-party retailer itcyapi.com.
 *
 * What it does (only on products whose fields reference itcyapi.com):
 *  - imageUrl / textureUrl  -> replaced with a generic in-house texture (public/textures)
 *  - trendyolPrice          -> cleared (it held itcyapi prices, mislabeled as Trendyol)
 *  - yerevdekorUrl          -> cleared (it held itcyapi product URLs)
 * Factual fields (name, size, finish, etc.) are kept. Products are NOT deleted,
 * so related leads / favorites / orders stay intact.
 *
 * Usage:
 *   node scripts/ingestion/cleanup_itcyapi_data.cjs           # dry run (no writes)
 *   node scripts/ingestion/cleanup_itcyapi_data.cjs --apply   # writes + backup file
 *
 * Before writing, the original values are saved to
 * scripts/ingestion/backups/itcyapi_cleanup_<timestamp>.json so the change is reversible.
 */
const fs = require('fs');
const path = require('path');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const APPLY = process.argv.includes('--apply');
const MARKER = 'itcyapi.com';

function refersToItcyapi(value) {
  if (!value) return false;
  let decoded = value;
  try {
    decoded = decodeURIComponent(value);
  } catch {
    // keep raw value
  }
  return decoded.toLowerCase().includes(MARKER);
}

function genericTexture(p) {
  const s = `${p.style || ''} ${p.name || ''} ${p.color || ''}`.toLowerCase();
  const dark = /antrasit|siyah|dark|black|anthracite/.test(s);
  if (/ahÅŸap|ahsap|wood|oak|teak/.test(s)) return dark ? '/textures/teak_ahsap.jpg' : '/textures/natural_oak.jpg';
  if (/mermer|marble|calacatta|marmo|onyx/.test(s)) return dark ? '/textures/borneo_antrasit.jpg' : '/textures/calacatta_gold.jpg';
  if (/taÅŸ|tas |stone|travertin/.test(s)) return '/textures/travertino_classico.jpg';
  if (dark) return '/textures/albatros_antrasit.jpg';
  return '/textures/concrete_light_grey.jpg';
}

async function main() {
  console.log(`itcyapi.com cleanup â€” mode: ${APPLY ? 'APPLY' : 'DRY RUN'}`);

  const candidates = await prisma.product.findMany({
    where: {
      OR: [
        { imageUrl: { contains: 'itcyapi', mode: 'insensitive' } },
        { textureUrl: { contains: 'itcyapi', mode: 'insensitive' } },
        { yerevdekorUrl: { contains: 'itcyapi', mode: 'insensitive' } },
      ],
    },
    select: {
      id: true, code: true, name: true, style: true, color: true,
      imageUrl: true, textureUrl: true, trendyolPrice: true, yerevdekorUrl: true,
    },
  });

  // Also catch proxied URLs that are percent-encoded (e.g. itcyapi%2Ecom is unlikely, but be safe)
  const affected = candidates.filter(
    (p) => refersToItcyapi(p.imageUrl) || refersToItcyapi(p.textureUrl) || refersToItcyapi(p.yerevdekorUrl)
  );

  console.log(`Affected products: ${affected.length}`);
  affected.slice(0, 10).forEach((p) => console.log(`  - ${p.code} | ${p.name}`));
  if (affected.length > 10) console.log(`  ... and ${affected.length - 10} more`);

  if (!APPLY || affected.length === 0) {
    if (!APPLY) console.log('\nDry run only. Re-run with --apply to write changes.');
    return;
  }

  const backupDir = path.join(__dirname, 'backups');
  fs.mkdirSync(backupDir, { recursive: true });
  const backupFile = path.join(backupDir, `itcyapi_cleanup_${Date.now()}.json`);
  fs.writeFileSync(backupFile, JSON.stringify(affected, null, 2), 'utf8');
  console.log(`Backup written: ${backupFile}`);

  let updated = 0;
  for (const p of affected) {
    const fallback = genericTexture(p);
    const data = {};
    if (refersToItcyapi(p.imageUrl)) data.imageUrl = fallback;
    if (refersToItcyapi(p.textureUrl)) data.textureUrl = fallback;
    if (refersToItcyapi(p.yerevdekorUrl) || refersToItcyapi(p.imageUrl)) {
      // the price came from the same itcyapi listing
      data.yerevdekorUrl = null;
      data.trendyolPrice = null;
    }
    await prisma.product.update({ where: { id: p.id }, data });
    updated++;
  }
  console.log(`[OK] Updated ${updated} products.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
