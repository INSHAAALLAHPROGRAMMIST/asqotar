// Versiya va yuklab oliş havolalari sayt yiğilayotganda GitHub'dan olinadi.
// Fayl topilmasa yiğiş töxtaydi: saytga böş tugma çiqmasin.
import type { Ilova } from '../data/ilovalar';

export const EGA = 'INSHAAALLAHPROGRAMMIST';

export interface Fayl {
  nom: string;
  yorliq: string;
  izoh?: string;
  url: string;
  hajm: number;
  /** GitHub release faylining o‘zida hisoblagan xesh */
  sha256?: string;
}

export interface Versiya {
  raqam: string;
  sana: string;
  sinov: boolean;
  sahifa: string;
  fayllar: Fayl[];
}

interface GhRelease {
  tag_name: string;
  draft: boolean;
  prerelease: boolean;
  published_at: string;
  html_url: string;
  assets: { name: string; size: number; browser_download_url: string; digest?: string | null }[];
}

const kesh = new Map<string, Promise<GhRelease[]>>();

async function sora(repo: string): Promise<GhRelease[]> {
  const token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN;
  const javob = await fetch(`https://api.github.com/repos/${EGA}/${repo}/releases?per_page=30`, {
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'asqotar-sayt',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  if (!javob.ok) throw new Error(`GitHub ${repo}: HTTP ${javob.status}`);
  return (await javob.json()) as GhRelease[];
}

function releaselar(repo: string) {
  let natija = kesh.get(repo);
  if (!natija) {
    natija = sora(repo);
    kesh.set(repo, natija);
  }
  return natija;
}

export async function oxirgiVersiya(ilova: Ilova): Promise<Versiya | null> {
  const qoida = ilova.release;
  if (!qoida) return null;

  // `releases/latest` pre-release'ni körmaydi, şuning uçun röyxatdan özimiz tanlaymiz.
  const mos = (await releaselar(ilova.repo))
    .filter((r) => !r.draft && qoida.teg.test(r.tag_name))
    .sort((a, b) => b.published_at.localeCompare(a.published_at));
  const oxirgi = mos[0];
  if (!oxirgi) throw new Error(`${ilova.nom}: mos release topilmadi`);

  const fayllar = qoida.fayllar.map(({ namuna, yorliq, izoh, eskidan }) => {
    const manba = eskidan ? mos : [oxirgi];
    const asset = manba.flatMap((r) => r.assets).find((a) => namuna.test(a.name));
    if (!asset) throw new Error(`${ilova.nom} ${oxirgi.tag_name}: ${namuna} fayli yöq`);
    return { nom: asset.name, yorliq, izoh, url: asset.browser_download_url, hajm: asset.size, sha256: asset.digest?.replace(/^sha256:/, '') };
  });

  return {
    raqam: oxirgi.tag_name.replace(/^(soz-)?v/, '').replace(/-linux$/, ''),
    sana: oxirgi.published_at.slice(0, 10),
    sinov: oxirgi.prerelease,
    sahifa: oxirgi.html_url,
    fayllar,
  };
}

export function hajm(bayt: number) {
  if (bayt < 1024) return `${bayt} bayt`;
  if (bayt < 1024 * 1024) return `${Math.round(bayt / 1024)} KB`;
  const mb = bayt / (1024 * 1024);
  return `${mb < 10 ? mb.toFixed(1).replace('.', ',') : Math.round(mb)} MB`;
}
