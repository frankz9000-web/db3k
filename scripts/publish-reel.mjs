import fs from 'node:fs';
import path from 'node:path';
import axios from 'axios';

// ============================================================
// Pubblica il reel "10 anni di maglie" su Facebook (pagina DB3K)
// Usa l'API Graph di Facebook (endpoint video_reels).
// Eseguire sul proprio PC: non condividere mai il token.
// ============================================================

const API_VERSION = 'v19.0';

// Impostare queste variabili d'ambiente prima di eseguire:
//   export FACEBOOK_PAGE_ID=252357235286115
//   export FACEBOOK_PAGE_ACCESS_TOKEN=EAAB...
const PAGE_ID = process.env.FACEBOOK_PAGE_ID;
const ACCESS_TOKEN = process.env.FACEBOOK_PAGE_ACCESS_TOKEN;

const PROJECT_ROOT = path.resolve(process.cwd());
const VIDEO_PATH = path.resolve(PROJECT_ROOT, 'public/fb/vecchia-nuova-maglia-2026/video.mp4');
const POSTER_PATH = path.resolve(PROJECT_ROOT, 'public/fb/vecchia-nuova-maglia-2026/poster.jpg');

const TITLE = '10 anni di maglie: la prima e l\'ultima salutano il 2026';
const DESCRIPTION =
  '🏁 Dieci anni di maglie DB3K, evolute fino al design DB3K-Ducati. ' +
  'La prima e l\'ultima salutano il 2026 e aprono la festa per i 10 anni di attività nel 2027. ' +
  'Forza DB3K!';

const GRAPH_VIDEO = `https://graph-video.facebook.com/${API_VERSION}`;
const GRAPH = `https://graph.facebook.com/${API_VERSION}`;

/** Fase 1: apre una sessione di upload per un video_reel */
async function startUpload() {
  console.log('▶ Avvio sessione upload reel...');
  const res = await axios.post(`${GRAPH_VIDEO}/${PAGE_ID}/video_reels`, null, {
    params: { upload_phase: 'start', access_token: ACCESS_TOKEN },
  });
  console.log('✓ Sessione avviata (video_id:', res.data.video_id, ')');
  return res.data;
}

/** Fase 2: carica il file binario del video sull'upload_url fornito da Facebook */
async function uploadVideo(uploadUrl, filePath) {
  console.log('▶ Caricamento video su Facebook...');
  const stat = fs.statSync(filePath);
  const stream = fs.createReadStream(filePath);

  await axios.post(uploadUrl, stream, {
    headers: {
      'Content-Type': 'video/mp4',
      'Content-Length': String(stat.size),
    },
    maxContentLength: Infinity,
    maxBodyLength: Infinity,
  });
  console.log('✓ Video caricato (', stat.size, 'bytes)');
}

/** Fase 3: comunica a Facebook che l'upload è terminato */
async function finishUpload(videoId) {
  console.log('▶ Finalizzazione upload...');
  await axios.post(`${GRAPH_VIDEO}/${PAGE_ID}/video_reels`, null, {
    params: { upload_phase: 'finish', video_id: videoId, access_token: ACCESS_TOKEN },
  });
  console.log('✓ Upload finalizzato');
}

/** Fase 4: pubblica il reel nativo sulla pagina */
async function publishReel(videoId) {
  console.log('▶ Pubblicazione reel...');
  const res = await axios.post(`${GRAPH}/${PAGE_ID}/video_reels`, null, {
    params: {
      video_id: videoId,
      title: TITLE,
      description: DESCRIPTION,
      access_token: ACCESS_TOKEN,
    },
  });
  console.log('✓ Reel pubblicato!');
  return res.data;
}

async function main() {
  if (!PAGE_ID) {
    throw new Error('FACEBOOK_PAGE_ID non impostata (es. 252357235286115)');
  }
  if (!ACCESS_TOKEN) {
    throw new Error('FACEBOOK_PAGE_ACCESS_TOKEN non impostata');
  }
  if (!fs.existsSync(VIDEO_PATH)) {
    throw new Error(`Video non trovato: ${VIDEO_PATH}`);
  }
  if (!fs.existsSync(POSTER_PATH)) {
    console.warn('⚠ Poster non trovato, proseguo senza miniatura:', POSTER_PATH);
  }

  const { video_id, upload_url } = await startUpload();
  await uploadVideo(upload_url, VIDEO_PATH);
  await finishUpload(video_id);
  const published = await publishReel(video_id);

  console.log('\n=== REEL PUBBLICATO ===');
  console.log('Reel ID:', published.id);
  console.log('Permalink:', `https://www.facebook.com/${PAGE_ID}/posts/${published.id}`);
}

main().catch((err) => {
  console.error('\n❌ ERRORE:', err.message);
  if (err.response) {
    console.error('Status HTTP:', err.response.status);
    console.error('Risposta Facebook:', JSON.stringify(err.response.data, null, 2));
  }
  process.exit(1);
});
