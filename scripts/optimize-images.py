from pathlib import Path
import re
from PIL import Image

SUBJECTS_DIR = Path('/home/antigravity/microanatomy_final/web_reader/public/subjects')
RASTER_EXTS = {'.png', '.jpg', '.jpeg'}
IMG_REF_RE = re.compile(r'([A-Za-z0-9_./-]+)\.(?:png|jpe?g)\b', re.IGNORECASE)


def convert_to_webp(src: Path) -> tuple[int, int, bool]:
    orig_size = src.stat().st_size
    resized = False
    with Image.open(src) as im:
        w, h = im.size
        work = im
        if max(w, h) > 1600:
            scale = 1600.0 / max(w, h)
            new_size = (max(1, int(round(w * scale))), max(1, int(round(h * scale))))
            work = work.resize(new_size, Image.Resampling.LANCZOS)
            resized = True

        if work.mode in ('RGBA', 'LA') or (work.mode == 'P' and 'transparency' in work.info):
            rgba = work.convert('RGBA')
            bg = Image.new('RGB', rgba.size, (255, 255, 255))
            bg.paste(rgba, mask=rgba.getchannel('A'))
            rgb = bg
        elif work.mode != 'RGB':
            rgb = work.convert('RGB')
        else:
            rgb = work

        dst = src.with_suffix('.webp')
        rgb.save(dst, format='WEBP', quality=85, method=6)

    new_size = dst.stat().st_size
    if src != dst:
        src.unlink(missing_ok=True)
    return orig_size, new_size, resized


def main() -> None:
    rasters = sorted(
        p for p in SUBJECTS_DIR.rglob('*')
        if p.is_file() and 'images' in p.parts and p.suffix.lower() in RASTER_EXTS
    )

    before_total = 0
    after_total = 0
    resized_count = 0
    for src in rasters:
        b, a, r = convert_to_webp(src)
        before_total += b
        after_total += a
        if r:
            resized_count += 1

    all_webps = sorted(
        p for p in SUBJECTS_DIR.rglob('*.webp')
        if p.is_file() and 'images' in p.parts
    )
    webp_total = sum(p.stat().st_size for p in all_webps)

    rewritten_docs = 0
    for subj_dir in sorted(d for d in SUBJECTS_DIR.iterdir() if d.is_dir()):
        img_root = subj_dir / 'images'
        if not img_root.exists():
            continue
        webp_stems = {p.stem for p in img_root.rglob('*.webp')}
        for md in sorted(subj_dir.rglob('*.md')):
            txt = md.read_text(encoding='utf-8')

            def _repl(match: re.Match[str]) -> str:
                prefix = match.group(1)
                stem = Path(prefix).name
                return f'{prefix}.webp' if stem in webp_stems else match.group(0)

            updated = IMG_REF_RE.sub(_repl, txt)
            if updated != txt:
                md.write_text(updated, encoding='utf-8')
                rewritten_docs += 1

    print(
        f'[optimize-images] Converted {len(rasters)} raster image(s) (resized={resized_count}): '
        f'{before_total / (1024 * 1024):.2f} MB -> {after_total / (1024 * 1024):.2f} MB | '
        f'Total WebP assets: {len(all_webps)} files ({webp_total / (1024 * 1024):.2f} MB) | '
        f'Updated {rewritten_docs} markdown doc(s)'
    )


if __name__ == '__main__':
    main()
