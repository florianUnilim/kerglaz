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
    "studio-cote-ocean-chambre-mansardee.webp",
    "studio-cote-ocean-espace-de-vie.webp",
    "studio-cote-ocean-salle-deau.webp",
    "studio-cote-ocean-acces-mezzanine.webp",
    "piscine-ker-glaz-maison-nocturne.webp",
    "piscine-chauffee-ker-glaz-nuit.webp",
    "terrasse-piscine-ker-glaz-soir.webp",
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
        if path.suffix.lower() == ".webp":
            image.save(path, "WEBP", quality=82, method=6)
        else:
            image.save(path, "JPEG", optimize=True, quality=82, progressive=True)

    after = path.stat().st_size
    print(f"{name}: {before / 1024 / 1024:.2f} -> {after / 1024 / 1024:.2f} Mo")
