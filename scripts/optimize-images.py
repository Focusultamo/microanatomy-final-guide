from pathlib import Path
from PIL import Image

images_dir = Path('/home/antigravity/microanatomy_final/web_reader/public/images')
pngs = sorted(images_dir.rglob('*.png'))

before_total = 0
after_total = 0
resized_count = 0

for p in pngs:
    orig_size = p.stat().st_size
    before_total += orig_size
    with Image.open(p) as im:
        w, h = im.size
        work = im
        if max(w, h) > 1600:
            scale = 1600.0 / max(w, h)
            new_size = (max(1, int(round(w * scale))), max(1, int(round(h * scale))))
            work = work.resize(new_size, Image.Resampling.LANCZOS)
            resized_count += 1

        if work.mode == 'RGBA':
            # Convert opaque RGBA images to RGB for smaller palette encoding
            alpha = work.getchannel('A')
            extrema = alpha.getextrema()
            if extrema == (255, 255):
                work = work.convert('RGB')

        if work.mode == 'RGBA':
            quantized = work.quantize(colors=256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.FLOYDSTEINBERG)
        elif work.mode in ('RGB', 'L'):
            rgb = work.convert('RGB') if work.mode != 'RGB' else work
            quantized = rgb.quantize(colors=256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.FLOYDSTEINBERG)
        else:
            quantized = work

        tmp = p.with_suffix('.opt.png')
        quantized.save(tmp, format='PNG', optimize=True)
        opt_size = tmp.stat().st_size
        if opt_size < orig_size:
            tmp.replace(p)
            after_total += opt_size
        else:
            tmp.unlink(missing_ok=True)
            after_total += orig_size

print(
    f"[optimize-images] Processed {len(pngs)} PNGs (resized={resized_count}): "
    f"{before_total / (1024*1024):.1f} MB -> {after_total / (1024*1024):.1f} MB"
)
