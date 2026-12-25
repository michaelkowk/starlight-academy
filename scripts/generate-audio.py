import asyncio
import json
import os
from pathlib import Path
import edge_tts

OUT_DIR = Path('/Users/michael/Project/Kids/public/audio')
MANIFEST_PATH = Path('/Users/michael/Project/Kids/src/lib/audioManifest.ts')

VOICE_ZH = 'zh-CN-XiaoyiNeural'  # Sweet, natural, lively young female Chinese voice
VOICE_EN = 'en-US-AnaNeural'     # Clear, natural, friendly child-like English voice

async def gen_one(sem: asyncio.Semaphore, item: dict):
    key = item['key']
    text = item['text']
    lang = item['lang']
    out_file = OUT_DIR / f'{key}.mp3'
    if out_file.exists() and out_file.stat().st_size > 200:
        return key, True

    voice = VOICE_EN if lang == 'en-US' else VOICE_ZH
    rate = '-6%' if lang == 'en-US' else '-2%'

    async with sem:
        for attempt in range(3):
            try:
                comm = edge_tts.Communicate(text=text, voice=voice, rate=rate)
                await comm.save(str(out_file))
                if out_file.exists() and out_file.stat().st_size > 200:
                    return key, True
            except Exception as e:
                if attempt == 2:
                    print(f'FAILED {key}: {e}')
                    return key, False
                await asyncio.sleep(0.8 * (attempt + 1))
    return key, False

async def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    items = json.loads(Path('/tmp/tts-phrases.json').read_text('utf-8'))
    sem = asyncio.Semaphore(10)
    results = await asyncio.gather(*(gen_one(sem, item) for item in items))
    ok_keys = sorted([k for k, ok in results if ok])
    failed = len(results) - len(ok_keys)

    manifest = (
        '// Auto-generated natural neural TTS manifest (zh-CN-XiaoyiNeural & en-US-AnaNeural)\n'
        'export const AVAILABLE_AUDIO_KEYS: ReadonlySet<string> = new Set([\n'
        + ',\n'.join(f'  "{k}"' for k in ok_keys)
        + '\n]);\n'
    )
    MANIFEST_PATH.write_text(manifest, 'utf-8')
    print(f'Done! Generated {len(ok_keys)} neural MP3s ({failed} failed).')

if __name__ == '__main__':
    asyncio.run(main())
