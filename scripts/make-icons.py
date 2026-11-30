"""Render the PWA icons from the master logos in docs/brand/.

    logo.svg       the live site (dawn colours, $)        -> pwa-192x192.png, favicon.svg, ...
    logo-test.svg  every other build (night colours, </>) -> pwa-192x192-test.png, favicon-test.svg, ...

vite.config.ts picks the set by Firebase project (src/lib/brand.ts).

Usage: python3 scripts/make-icons.py public
Needs `rsvg-convert` (Debian/Ubuntu: librsvg2-bin; macOS: brew install librsvg).
"""
import pathlib
import subprocess
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
out = pathlib.Path(sys.argv[1])


def render(svg: str, size: int, path: pathlib.Path) -> None:
    with tempfile.NamedTemporaryFile("w", suffix=".svg") as f:
        f.write(svg)
        f.flush()
        subprocess.run(["rsvg-convert", "-w", str(size), "-h", str(size), f.name, "-o", str(path)], check=True)


for master_name, suffix in (("logo.svg", ""), ("logo-test.svg", "-test")):
    master = (ROOT / "docs/brand" / master_name).read_text()
    # Maskable and Apple icons must be opaque squares: the phone applies its own corner shape.
    square = master.replace('rx="14"', 'rx="0"')
    (out / f"favicon{suffix}.svg").write_text(master)
    render(master, 192, out / f"pwa-192x192{suffix}.png")
    render(master, 512, out / f"pwa-512x512{suffix}.png")
    render(square, 512, out / f"pwa-maskable-512x512{suffix}.png")
    render(square, 180, out / f"apple-touch-icon{suffix}.png")
    render(master, 512, ROOT / "docs/brand" / f"logo{suffix}-512.png")
