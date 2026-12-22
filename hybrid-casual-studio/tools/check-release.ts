/** npm run check:release -> refuses a store build that still contains test shops, test ads or empty settings. */
import { readFileSync } from 'node:fs';
import release from '../src/config/release.json';

const TEST = 'ca-app-pub-3940256099942544', problems: string[] = [];
const strings = readFileSync('android/app/src/main/res/values/strings.xml', 'utf8');
if (release.iap !== 'live') problems.push('src/config/release.json: "iap" hâlâ "mock". Bu hâliyle herkes bedava elmas alır.');
if (!release.revenueCatAndroidKey.startsWith('goog_')) problems.push('src/config/release.json: "revenueCatAndroidKey" boş veya hatalı ("goog_" ile başlamalı).');
if (release.ads !== 'live') problems.push('src/config/release.json: "ads" hâlâ "mock".');
if (JSON.stringify(release.admob.android).includes(TEST)) problems.push('src/config/release.json: AdMob reklam birimleri Google\'ın test kimlikleri.');
if (strings.includes(TEST)) problems.push('android/app/src/main/res/values/strings.xml: "admob_app_id" Google\'ın test kimliği.');
if (!release.privacyPolicyUrl.startsWith('https://')) problems.push('src/config/release.json: "privacyPolicyUrl" boş.');
if (problems.length) {
  console.error(`\nMağaza sürümü hazır değil (${problems.length} eksik):\n\n- ${problems.join('\n- ')}\n`);
  process.exit(1);
}
console.log('Mağaza ayarları tamam.');
