"""
Convert a pixel-art PNG to a compact SVG.

Handles anti-aliased / upscaled pixel art by:
  1. Downscaling with nearest-neighbor to a target width
  2. Quantizing to a limited color palette
  3. Snapping near-transparent pixels to fully transparent
  4. Merging horizontal runs of identical color into single rects

Usage:
    python scripts/png_to_svg.py <input.png> <output.svg> [options]

Options:
    --width N     Target width in pixels before SVG conversion (default: 192)
    --colors N    Max colors in quantized palette (default: 16)
    --alpha-threshold N  Pixels with alpha below this are transparent (default: 128)
"""

import argparse
from pathlib import Path

try:
    from PIL import Image
except ImportError:
    raise SystemExit("Pillow is required.  Install with:  pip install Pillow")


def png_to_svg(
    input_path: str,
    output_path: str,
    target_width: int = 192,
    max_colors: int = 16,
    alpha_threshold: int = 128,
) -> None:
    img = Image.open(input_path).convert("RGBA")
    orig_w, orig_h = img.size

    # 1. Downscale with nearest-neighbor to preserve pixel edges
    ratio = target_width / orig_w
    target_height = round(orig_h * ratio)
    img = img.resize((target_width, target_height), Image.NEAREST)

    # 2. Separate alpha channel, quantize RGB, then recombine
    #    Split into RGB + A so we can quantize colors independently
    rgb = img.convert("RGB")
    alpha = img.split()[3]

    # Quantize RGB to limited palette
    rgb_q = rgb.quantize(colors=max_colors, method=Image.Quantize.MEDIANCUT)
    rgb_palette = rgb_q.getpalette()  # flat list [r, g, b, r, g, b, ...]
    rgb_back = rgb_q.convert("RGB")

    # 3. Rebuild RGBA with quantized RGB and thresholded alpha
    w, h = rgb_back.size
    rgb_px = rgb_back.load()
    alpha_px = alpha.load()

    rects: list[str] = []

    for y in range(h):
        x = 0
        while x < w:
            a = alpha_px[x, y]

            # Skip transparent
            if a < alpha_threshold:
                x += 1
                continue

            r, g, b = rgb_px[x, y]

            # Merge horizontal run of identical color
            run = 1
            while (
                x + run < w
                and alpha_px[x + run, y] >= alpha_threshold
                and rgb_px[x + run, y] == (r, g, b)
            ):
                run += 1

            hex_color = f"#{r:02x}{g:02x}{b:02x}"
            rects.append(
                f'<rect x="{x}" y="{y}" '
                f'width="{run}" height="1" '
                f'fill="{hex_color}"/>'
            )

            x += run

    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" '
        f'viewBox="0 0 {w} {h}" '
        f'width="{w}" height="{h}" '
        f'shape-rendering="crispEdges">\n'
        + "\n".join(rects)
        + "\n</svg>\n"
    )

    Path(output_path).write_text(svg)
    print(
        f"Wrote {output_path}\n"
        f"  Original: {orig_w}x{orig_h} -> Downscaled: {w}x{h}\n"
        f"  Palette: {max_colors} colors, {len(rects)} rects\n"
        f"  File size: {len(svg) / 1024:.0f} KB"
    )


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Convert pixel-art PNG to SVG")
    parser.add_argument("input", help="Input PNG file")
    parser.add_argument("output", help="Output SVG file")
    parser.add_argument("--width", type=int, default=192, help="Target width (default: 192)")
    parser.add_argument("--colors", type=int, default=16, help="Max palette colors (default: 16)")
    parser.add_argument("--alpha-threshold", type=int, default=128, help="Alpha cutoff (default: 128)")
    args = parser.parse_args()
    png_to_svg(args.input, args.output, args.width, args.colors, args.alpha_threshold)
