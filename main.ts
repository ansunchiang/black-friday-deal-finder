import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repository = fileURLToPath(new URL('.', import.meta.url));
const destination = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const dossierLimits = {
  text_max_bytes: 160 * 1024,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  app_max_files: 993,
  app_max_bytes: 16 * 1024 * 1024,
};

function stageSite(): void {
  const outputCaptures = resolve(destination, 'screenshots');
  mkdirSync(outputCaptures, { recursive: true });
  cpSync(resolve(repository, 'app'), resolve(destination, 'app'), { recursive: true });

  const captures = resolve(repository, 'screenshots');
  if (existsSync(captures)) cpSync(captures, outputCaptures, { recursive: true });
}

stageSite();
const dossier = buildDossier(destination, dossierLimits);
writeFileSync(resolve(destination, 'dossier.json'), dossier);
