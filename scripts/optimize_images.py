from pathlib import Path
from PIL import Image, ImageOps

names = (
    "piscine-facade.jpg",
    "terrasse-table-piscine.jpg",
    "studio-golfe-espace-vie.jpeg",
    "studio-golfe-chambre-mansarde.jpeg",
    "studio-golfe-cuisine.jpeg",
    "studio-lavabo.jpg",
    "studio-mezzanine.jpg",
    "studio-douche.jpg",
    "terrasse-veranda.jpg",
    "veranda-tournesols.jpg",
    "veranda-salon.jpg",
    "sejour.jpg",
    "salle-a-manger.jpg",
    "salon-escalier.jpg",
    "salon-piano.jpg",
    "salon-tableau.jpg",
    "sdb-maison.jpg",
    "sdb-maison-2.jpg",
    "piscine-terrasse.jpg",
    "serre.jpg",
)

images_dir = Path("images")

for name in names:
    path = images_dir / name
    if not path.exists():
        continue

    before = path.stat().st_size
    with Image.open(path) as image:
        image = ImageOps.exif_transpose(image)
        image.thumbnail((1600, 1600), Image.Resampling.LANCZOS)
        if image.mode in ("RGBA", "P"):
            image = image.convert("RGB")
        image.save(path, optimize=True, quality=82, progressive=True)

    after = path.stat().st_size
    print(f"{name}: {before / 1024 / 1024:.2f} -> {after / 1024 / 1024:.2f} Mo")
