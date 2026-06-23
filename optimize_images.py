#!/usr/bin/env python3
import os
from pathlib import Path
from PIL import Image

PUBLIC_DIR = Path('public')
IMAGES = [
    '597993159_1462021458756919_389425364900792864_n.jpg',
    '488601751_2073912036416218_6625641369049656661_n.jpg',
    '475289316_2019759331831489_3760699352066692818_n.jpg',
    '488648985_2073917413082347_7560691523779605854_n.jpg',
    '33962112_415788282228610_3545692981149302784_n.jpg',
    '184658743_1143502896123808_6999664684779800948_n.jpg',
    '481204017_1217383993220668_5356815404539593045_n.jpg',
]

for img_name in IMAGES:
    img_path = PUBLIC_DIR / img_name
    if not img_path.exists():
        continue

    try:
        # Open, optimize, and re-save
        img = Image.open(img_path)

        # Optimize: reduce to RGB if RGBA (no alpha needed for JPG)
        if img.mode in ('RGBA', 'LA', 'P'):
            rgb_img = Image.new('RGB', img.size, (255, 255, 255))
            rgb_img.paste(img, mask=img.split()[-1] if img.mode == 'RGBA' else None)
            img = rgb_img

        # Save with quality 85 (high quality, smaller file)
        img.save(img_path, 'JPEG', quality=85, optimize=True)
        size_kb = img_path.stat().st_size / 1024
        print(f'OK {img_name}: {size_kb:.1f} KB')
    except Exception as e:
        print(f'FAIL {img_name}: {e}')

print('Image optimization complete')
