import { execFile } from 'node:child_process';
import { existsSync } from 'node:fs';
import { readdir, rename, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

/**
 * Legt zu jedem hochgeladenen Hochzeits-Clip eine Web-Fassung daneben:
 * `IMG_1.mov` bleibt liegen, `IMG_1.mov.web.mp4` wird ausgeliefert.
 *
 * Handys liefern teils HEVC, das nicht jeder Browser abspielt, und rund
 * 25 Mbit/s — 35 Sekunden sind über 100 MB. Die Web-Fassung ist H.264 mit
 * höchstens 1280 px an der langen Seite. `-map_metadata -1` lässt dabei auch
 * den Aufnahmeort weg, den iPhones in die Datei schreiben.
 *
 * Payload liefert die Datei über `/api/wedding-clips/file/…` mit aus, weil die
 * Collection ohne Einschränkung lesbar ist. Solange es noch keine Web-Fassung
 * gibt (oder ffmpeg fehlt, etwa lokal), zeigt die Seite das Original.
 */
export const CLIPS_DIR = path.join(process.cwd(), 'media', 'clips');

const WEB_SUFFIX = '.web.mp4';
const PART_SUFFIX = '.part';

export function hasWebCopy(filename: string): boolean {
  return existsSync(path.join(CLIPS_DIR, filename + WEB_SUFFIX));
}

export function webCopyName(filename: string): string {
  return filename + WEB_SUFFIX;
}

export async function deleteWebCopy(filename: string): Promise<void> {
  await rm(path.join(CLIPS_DIR, webCopyName(filename)), { force: true });
}

function transcode(input: string, output: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const child = execFile(
      'ffmpeg',
      [
        '-nostdin', '-v', 'error', '-y',
        '-i', input,
        '-map', '0:v:0', '-map', '0:a:0?', '-map_metadata', '-1',
        '-vf', "scale='if(gte(iw,ih),min(1280,iw),-2)':'if(gte(iw,ih),-2,min(1280,ih))':out_range=tv,format=yuv420p",
        '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '23', '-fpsmax', '30', '-threads', '2',
        '-c:a', 'aac', '-b:a', '128k', '-ac', '2',
        '-movflags', '+faststart', '-f', 'mp4',
        output,
      ],
      { timeout: 15 * 60 * 1000 },
      (error) => (error ? reject(error) : resolve())
    );
    // Die Website teilt sich die VM mit ffmpeg und geht vor.
    if (child.pid) {
      try {
        os.setPriority(child.pid, os.constants.priority.PRIORITY_LOW);
      } catch {
        // Der Prozess ist schon beendet.
      }
    }
  });
}

// Auf `globalThis`, weil Next Serverstart und API-Route getrennt bündelt: Zwei
// Modulinstanzen würden sonst gleichzeitig in dieselbe Datei schreiben.
const state = ((globalThis as { __clipWebCopy?: { running: boolean; rerun: boolean } }).__clipWebCopy ??= {
  running: false,
  rerun: false,
});

/**
 * Erzeugt alle fehlenden Web-Fassungen, eine nach der anderen. Läuft beim
 * Serverstart und nach jedem Upload; wirft nie.
 */
export async function createMissingWebCopies(): Promise<void> {
  if (state.running) {
    state.rerun = true;
    return;
  }
  state.running = true;
  try {
    do {
      state.rerun = false;
      const files = await readdir(CLIPS_DIR).catch(() => [] as string[]);
      for (const file of files) {
        if (file.endsWith(WEB_SUFFIX) || file.endsWith(PART_SUFFIX) || hasWebCopy(file)) continue;

        const source = path.join(CLIPS_DIR, file);
        const target = path.join(CLIPS_DIR, webCopyName(file));
        const part = target + PART_SUFFIX;
        try {
          await transcode(source, part);
          // Währenddessen gelöscht? Dann keine verwaiste Kopie hinterlassen.
          if (existsSync(source)) await rename(part, target);
          console.info(`[clips] web copy ready: ${file}`);
        } catch (err) {
          console.warn(`[clips] web copy failed: ${file} —`, err instanceof Error ? err.message : err);
        } finally {
          await rm(part, { force: true });
        }
      }
    } while (state.rerun);
  } finally {
    state.running = false;
  }
}
