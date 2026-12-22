"""Generate cora-empty-bottle.png and cora-filled-bottle.png from reference assets."""

from pathlib import Path
import shutil
import numpy as np
from PIL import Image


def main() -> None:
    root = Path(__file__).resolve().parent
    empty_path = root / "empty-bottle.png"
    sheet_path = root / "strawberry-cora.png"
    out_empty = root / "cora-empty-bottle.png"
    out_filled = root / "cora-filled-bottle.png"

    # Exact copy for cora-empty-bottle.png
    shutil.copyfile(empty_path, out_empty)

    # Step 1: Sample juice colour from strawberry-cora.png (x 380-420, y 300-420)
    sheet = np.asarray(Image.open(sheet_path).convert("RGBA"))
    region = sheet[300:421, 380:421]
    r, g, b, a = region[..., 0], region[..., 1], region[..., 2], region[..., 3]
    valid = (a > 128) & ~((r > 240) & (g > 240) & (b > 240))
    samples = region[valid][:, :3]
    juice = np.median(samples, axis=0)
    juice_rgb = tuple(int(round(c)) for c in juice)
    juice_hex = "#{:02X}{:02X}{:02X}".format(*juice_rgb)
    print(f"Sampled juice colour: RGB{juice_rgb} ({juice_hex})")

    # Step 2: Bottle mask and fill level
    bottle_img = Image.open(empty_path).convert("RGBA")
    arr = np.asarray(bottle_img, dtype=np.float32).copy()
    h, w = arr.shape[:2]
    alpha = arr[..., 3]
    mask = alpha > 8
    rows = np.where(mask.any(axis=1))[0]
    top = int(rows[0])
    bottom = int(rows[-1])
    level = top + 0.12 * (bottom - top)
    print(f"Bottle bounds: top={top}, bottom={bottom}, fill_level={level:.2f}px")

    # Step 3: Label protection ellipse
    yy, xx = np.mgrid[0:h, 0:w]
    cx, cy = w * 0.5, h * 0.48
    rx, ry = w * 0.36, h * 0.245
    in_label = (((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2) <= 1.0

    # Step 4: Juice blend inside mask, at/below fill level, outside label
    target = mask & (yy >= level) & (~in_label)
    s = np.clip((yy - level) / 6.0, 0.0, 1.0)
    k = (0.72 * s)[target, None]

    rgb = arr[target, :3]
    new_rgb = rgb * (1.0 - k) + (rgb * juice[None, :] / 255.0) * k + juice[None, :] * 0.12 * k
    arr[target, :3] = np.clip(np.round(new_rgb), 0, 255)

    filled_img = Image.fromarray(arr.astype(np.uint8), mode="RGBA")
    filled_img.save(out_filled)

    # Verification check: ensure label pixels are 100% identical
    orig_arr = np.asarray(bottle_img)
    fill_arr = np.asarray(filled_img)
    label_diff = np.abs(orig_arr[in_label].astype(int) - fill_arr[in_label].astype(int)).max()
    print(f"Max label pixel difference: {label_diff}")

    # Side-by-side preview on soft pink background (#F2AFC0)
    preview_dir = Path(
        r"C:\Users\moham\.gemini\antigravity\brain\e3628fad-2732-4275-b487-aeaddd213a4c\scratch"
    )
    preview_dir.mkdir(parents=True, exist_ok=True)
    preview_path = preview_dir / "bottle-preview.png"

    pad = 36
    gap = 36
    bg = Image.new("RGBA", (w * 2 + pad * 2 + gap, h + pad * 2), (242, 175, 192, 255))
    bg.paste(bottle_img, (pad, pad), bottle_img)
    bg.paste(filled_img, (pad + w + gap, pad), filled_img)
    bg.save(preview_path)
    print(f"Saved: {out_empty.name}, {out_filled.name}")
    print(f"Preview: {preview_path}")


if __name__ == "__main__":
    main()
