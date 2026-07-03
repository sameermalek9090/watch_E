"""
SM Watch — Complete Database Seed
Run: python seed.py
"""
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from store.models import Category, Brand, Product, ProductImage

# ─────────────────────────────────────────────
# Real watch images from Unsplash (free to use)
# ─────────────────────────────────────────────
WATCH_IMAGES = {
    # Gold / Luxury watches
    'gold_dress':      'https://images.unsplash.com/photo-1622434641406-a158123450f9?w=800&q=80',
    'gold_classic':    'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=800&q=80',
    'gold_skeleton':   'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=80',
    'gold_round':      'https://images.unsplash.com/photo-1548169874-53e85f753f1e?w=800&q=80',
    # Silver / Steel watches
    'steel_sport':     'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=800&q=80',
    'steel_dive':      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&q=80',
    'steel_chrono':    'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=800&q=80',
    'steel_dress':     'https://images.unsplash.com/photo-1587925358603-c2eea5305bbc?w=800&q=80',
    # Black / Dark watches
    'black_sport':     'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&q=80',
    'black_chrono':    'https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=800&q=80',
    'black_tactical':  'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&q=80',
    # Rose Gold
    'rose_elegant':    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
    'rose_slim':       'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=800&q=80',
    # Heritage / Classic
    'heritage_1':      'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800&q=80',
    'heritage_2':      'https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=800&q=80',
    'heritage_pocket': 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=800&q=80',
}

# Extra detail shots per product (gallery images)
DETAIL_SHOTS = [
    'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=800&q=80',
    'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80',
    'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&q=80',
    'https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=800&q=80',
]


def clear_existing():
    print("Clearing existing product data...")
    ProductImage.objects.all().delete()
    Product.objects.all().delete()
    Brand.objects.all().delete()
    Category.objects.all().delete()
    print("Done.")


def add_image(product, url, is_main=False):
    ProductImage.objects.create(product=product, image_url=url, is_main=is_main)


def seed():
    clear_existing()

    # ── Categories ──────────────────────────────
    cat_luxury,   _ = Category.objects.get_or_create(name='Luxury Collection')
    cat_sport,    _ = Category.objects.get_or_create(name='Sport')
    cat_classic,  _ = Category.objects.get_or_create(name='Classic Heritage')
    cat_limited,  _ = Category.objects.get_or_create(name='Limited Edition')
    cat_ladies,   _ = Category.objects.get_or_create(name="Ladies' Collection")

    # ── Brands ──────────────────────────────────
    b_sm,         _ = Brand.objects.get_or_create(name='SM Watch')
    b_aurum,      _ = Brand.objects.get_or_create(name='Aurum')
    b_noir,       _ = Brand.objects.get_or_create(name='Maison Noir')
    b_soleil,     _ = Brand.objects.get_or_create(name='Soleil')
    b_heritage,   _ = Brand.objects.get_or_create(name='Heritage & Co.')

    # ────────────────────────────────────────────
    # PRODUCTS
    # ────────────────────────────────────────────

    # 1. SM Imperial Gold
    p = Product.objects.create(
        name='SM Imperial Gold',
        brand=b_sm,
        category=cat_luxury,
        description=(
            'The SM Imperial Gold is our flagship masterpiece — a 42mm case crafted from '
            '18k solid yellow gold, housing a hand-wound tourbillon calibre with a 72-hour '
            'power reserve. The guilloché dial in champagne gold is finished with applied '
            'Roman numerals and a sapphire exhibition caseback. Each piece is individually '
            'numbered and delivered in our signature mahogany presentation box.\n\n'
            'Features: 18k Yellow Gold, Hand-Wound Tourbillon, Sapphire Crystal, '
            'Exhibition Caseback, Alligator Leather Strap, 50m Water Resistance.'
        ),
        price=48500.00, old_price=52000.00,
        stock=8, is_featured=True,
    )
    add_image(p, WATCH_IMAGES['gold_skeleton'],  is_main=True)
    add_image(p, WATCH_IMAGES['gold_classic'])
    add_image(p, DETAIL_SHOTS[0])

    # 2. SM Noir Phantom
    p = Product.objects.create(
        name='SM Noir Phantom',
        brand=b_sm,
        category=cat_luxury,
        description=(
            'The Noir Phantom is SM Watch\'s bold statement in black DLC-coated titanium. '
            'A 44mm skeletonized movement is exposed through front and rear sapphire crystals, '
            'revealing the intricate black-rhodium bridges and wheels. Limited to 100 pieces '
            'worldwide, each signed by our master watchmaker.\n\n'
            'Features: DLC-Coated Titanium, Automatic Skeleton Movement, Dual Sapphire Crystals, '
            'Black Rubber Strap, 100m Water Resistance.'
        ),
        price=32000.00,
        stock=12, is_featured=True,
    )
    add_image(p, WATCH_IMAGES['black_chrono'],   is_main=True)
    add_image(p, WATCH_IMAGES['black_sport'])
    add_image(p, DETAIL_SHOTS[1])

    # 3. Aurum Perpetuelle
    p = Product.objects.create(
        name='Aurum Perpetuelle',
        brand=b_aurum,
        category=cat_luxury,
        description=(
            'A perpetual calendar complication that never needs manual date correction — '
            'the Perpetuelle automatically accounts for months of different lengths and '
            'leap years until 2100. Set in a 40mm 18k rose gold case with a meteorite dial.\n\n'
            'Features: 18k Rose Gold, Perpetual Calendar, Moonphase, Sapphire Crystal, '
            'Brown Alligator Strap.'
        ),
        price=55000.00,
        stock=5, is_featured=True,
    )
    add_image(p, WATCH_IMAGES['rose_elegant'],   is_main=True)
    add_image(p, WATCH_IMAGES['rose_slim'])
    add_image(p, DETAIL_SHOTS[2])

    # 4. SM Heritage Chronograph
    p = Product.objects.create(
        name='SM Heritage Chronograph',
        brand=b_sm,
        category=cat_classic,
        description=(
            'Inspired by our founding calibre from 1924, the Heritage Chronograph faithfully '
            'recreates the column-wheel split-seconds mechanism in a vintage-style 39mm '
            'stainless steel case. The panda dial with blued hands is protected by a domed '
            'sapphire crystal.\n\n'
            'Features: Stainless Steel, Manual-Wind Column-Wheel Chronograph, Domed Sapphire, '
            'Vintage Leather Strap, 30m Water Resistance.'
        ),
        price=12800.00, old_price=14500.00,
        stock=20, is_featured=True,
    )
    add_image(p, WATCH_IMAGES['heritage_1'],     is_main=True)
    add_image(p, WATCH_IMAGES['heritage_2'])
    add_image(p, DETAIL_SHOTS[3])

    # 5. Maison Noir Aviateur
    p = Product.objects.create(
        name='Maison Noir Aviateur',
        brand=b_noir,
        category=cat_sport,
        description=(
            'Born from the cockpits of 1950s test pilots, the Aviateur features an oversized '
            'onion crown for gloved operation, a matte black dial with luminescent numerals, '
            'and an anti-magnetic soft iron inner case. Water-resistant to 200m.\n\n'
            'Features: PVD Steel, Anti-Magnetic, Automatic Movement, '
            'Black Calfskin Strap, 200m Water Resistance.'
        ),
        price=8900.00,
        stock=30,
    )
    add_image(p, WATCH_IMAGES['black_tactical'],  is_main=True)
    add_image(p, WATCH_IMAGES['steel_sport'])

    # 6. SM Sport Diver 300
    p = Product.objects.create(
        name='SM Sport Diver 300',
        brand=b_sm,
        category=cat_sport,
        description=(
            'Engineered for the deep, the SM Sport Diver 300 meets ISO 6425 dive watch '
            'standards. Its ceramic unidirectional bezel, screw-down crown and helium '
            'escape valve make it a true professional tool watch. Anti-reflective sapphire '
            'crystal and Super-LumiNova fill every hour marker.\n\n'
            'Features: Brushed Steel, Ceramic Bezel, Automatic 25-Jewel Movement, '
            'Rubber & Bracelet Strap Options, 300m Water Resistance.'
        ),
        price=6200.00,
        stock=25,
    )
    add_image(p, WATCH_IMAGES['steel_dive'],      is_main=True)
    add_image(p, WATCH_IMAGES['steel_sport'])

    # 7. Soleil Lumière Ladies
    p = Product.objects.create(
        name='Soleil Lumière',
        brand=b_soleil,
        category=cat_ladies,
        description=(
            'The Lumière is an ode to feminine elegance. Its 34mm white gold case is set '
            'with 96 brilliant-cut diamonds on the bezel, surrounding a mother-of-pearl '
            'dial with a delicate sunray finish. The diamond-set crown adds a final touch '
            'of refinement.\n\n'
            'Features: 18k White Gold, Diamond Bezel (2.4ct), Mother-of-Pearl Dial, '
            'Swiss Quartz, Satin Leather Strap.'
        ),
        price=22500.00,
        stock=10,
    )
    add_image(p, WATCH_IMAGES['rose_slim'],        is_main=True)
    add_image(p, WATCH_IMAGES['rose_elegant'])

    # 8. Heritage Pocket Tourbillon
    p = Product.objects.create(
        name='Heritage Pocket Tourbillon',
        brand=b_heritage,
        category=cat_limited,
        description=(
            'A modern reinterpretation of the classic pocket watch — reimagined for the '
            'contemporary collector. The 50mm case in sterling silver houses an exposed '
            'flying tourbillon and a hand-engraved movement plate. Only 24 pieces will '
            'ever be made.\n\n'
            'Features: Sterling Silver Case, Flying Tourbillon, Hand-Engraved Movement, '
            'Solid Silver Chain, Limited to 24 Pieces Worldwide.'
        ),
        price=75000.00,
        stock=3, is_featured=True,
    )
    add_image(p, WATCH_IMAGES['heritage_pocket'],  is_main=True)
    add_image(p, WATCH_IMAGES['heritage_1'])

    # 9. SM Steel Chronometer
    p = Product.objects.create(
        name='SM Steel Chronometer',
        brand=b_sm,
        category=cat_classic,
        description=(
            'COSC-certified to ±4 seconds per day, the SM Steel Chronometer is the '
            'pinnacle of precision in a slim 38mm case. The lacquered cream dial with '
            'black printed indices and slim Dauphine hands recalls mid-century Swiss '
            'watchmaking at its finest.\n\n'
            'Features: Polished Steel, COSC-Certified Automatic, Sapphire Crystal, '
            'Cream Leather Strap, 50m Water Resistance.'
        ),
        price=7800.00,
        stock=18,
    )
    add_image(p, WATCH_IMAGES['steel_dress'],      is_main=True)
    add_image(p, WATCH_IMAGES['steel_chrono'])

    # 10. Aurum Skeleton Rose
    p = Product.objects.create(
        name='Aurum Skeleton Rose',
        brand=b_aurum,
        category=cat_limited,
        description=(
            'A fully skeletonized dial in 18k rose gold reveals every intricate component '
            'of the hand-wound movement. The openwork bridges are hand-chamfered and '
            'mirror-polished. The pink sapphire at 12 o\'clock adds a singular touch of colour.\n\n'
            'Features: 18k Rose Gold, Skeleton Hand-Wound Movement, Pink Sapphire Accent, '
            'Sapphire Exhibition Caseback, Ostrich Leather Strap. Limited to 50 Pieces.'
        ),
        price=38000.00,
        stock=6,
    )
    add_image(p, WATCH_IMAGES['gold_round'],       is_main=True)
    add_image(p, WATCH_IMAGES['gold_dress'])

    # 11. SM Black Chrono Racer
    p = Product.objects.create(
        name='SM Black Chrono Racer',
        brand=b_sm,
        category=cat_sport,
        description=(
            'Purpose-built for speed, the SM Black Chrono Racer integrates a flyback '
            'chronograph with a tachymeter ceramic bezel. Its monoblock carbon fibre case '
            'weighs just 42 grams yet is shockproof to 5,000G. The rubber strap is '
            'interchangeable with a titanium bracelet.\n\n'
            'Features: Carbon Fibre, Flyback Chronograph, Ceramic Tachymetre Bezel, '
            'Rubber/Titanium Strap Options, 100m Water Resistance.'
        ),
        price=15500.00,
        stock=14,
    )
    add_image(p, WATCH_IMAGES['black_sport'],      is_main=True)
    add_image(p, WATCH_IMAGES['black_chrono'])

    # 12. Maison Noir Grande Complication
    p = Product.objects.create(
        name='Maison Noir Grande Complication',
        brand=b_noir,
        category=cat_limited,
        description=(
            'The pinnacle of our manufacture — the Grande Complication combines a '
            'minute repeater, perpetual calendar and flying tourbillon in a single '
            '45mm platinum case. The movement consists of 612 hand-finished components '
            'and requires 1,400 hours of assembly and regulation.\n\n'
            'Features: Platinum 950, Minute Repeater, Perpetual Calendar, Flying Tourbillon, '
            'Hand-Finished 612-Component Movement. Bespoke Order Only.'
        ),
        price=195000.00,
        stock=2,
    )
    add_image(p, WATCH_IMAGES['steel_chrono'],     is_main=True)
    add_image(p, WATCH_IMAGES['black_tactical'])

    print(f"\n✓ Seeded {Product.objects.count()} products across {Category.objects.count()} categories and {Brand.objects.count()} brands.")
    print("\nCategories:")
    for c in Category.objects.all():
        print(f"  · {c.name} ({c.products.count()} products)")
    print("\nProducts:")
    for prod in Product.objects.all():
        main = prod.images.filter(is_main=True).first()
        print(f"  · {prod.name} — ${prod.price} — Image: {'✓' if main else '✗'}")


if __name__ == '__main__':
    seed()

