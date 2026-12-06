# Product

<!-- impeccable:product-schema 1 -->

Scope: the Paman Ice Cream landing page (`/pamanIceCream`) inside the ruangan.my Astro site. The rest of the site (the ruangan blog) is out of scope.

## Platform

web

## Users

Families and passers-by in and around Seksyen 19, Shah Alam, mostly on phones, often found via TikTok (@aiskrimkelapathailand) or Google Maps. Their job: decide whether to stop by the stall, find out when it is open and where it is, and see what a cup costs. A secondary audience wants to book an ice cream station for a wedding, birthday or corporate event.

## Product Purpose

Paman Ice Cream sells Thai-style coconut ice cream (aiskrim kelapa original Thailand) in cups from a market stall in Shah Alam, plus an event catering station. The page exists to get people to the stall. Success: a visitor knows the price, the hours and the location within seconds and taps through to Google Maps. Event enquiries via WhatsApp come second.

## Positioning

A single-person stall started in 2024 by Paman, who fell for coconut ice cream while studying at Universiti Malaysia Kelantan and recreated it after rounds of R&D. One flavour, three cup sizes, every topping free.

## Operating Context

- Stall: Jalan Nelayan 19/B, Seksyen 19, 40300 Shah Alam, Selangor. Open Sunday, Monday, Wednesday, Thursday, Saturday, 11.30 am to 5.00 pm (closed Tuesday and Friday).
- Contact and booking: WhatsApp +60 18-287 6201.
- Social: TikTok @aiskrimkelapathailand.

## Capabilities and Constraints

- Menu: one flavour (coconut). Sizes Kecil RM4, Sederhana RM6, Besar RM8, per cup.
- Free toppings with every cup: Roti, Nata de Coco, Sprinkle, Kacang Hancur, Koko Krunch, Susu, Pulut, Jagung.
- Event catering: ice cream station for weddings, birthdays and corporate events, by WhatsApp enquiry. No package prices exist.
- Stack: Astro 6 + Tailwind 4, static, deployed to GitHub Pages. Page-specific layout `PIC_Layout` and components in `src/components/PIC_LP/`. Keep the JSON-LD IceCreamShop data accurate.

## Brand Commitments

- Logo: the round retro pink/teal "Paman Ice Cream" cone badge (`public/assets/logoPic.webp`), kept as is.
- The real stall's lime-green banner with black capitals ("AISKRIM KELAPA ORIGINAL THAILAND") is part of the brand look.
- Copy stays in Bahasa Melayu; wording may be tightened, facts may not change.
- The fixed footer credit pill ("©2025 Paman Ice Cream · naquib.dev", linking to the developer portfolio) stays. Confirmed 2026-12-06: it stays hidden while the hero is in view and appears once the hero has scrolled off, so it never covers the hero's price/hours/location strip.

## Evidence on Hand

Real photos in `public/assets/images/pamanIceCream/`: `iceCream.webp` (cutout cup, transparent), `stall.webp` (stall front with banner and price board), `bg1.webp` (cup held in front of the stall), `cupSize2.webp` (three empty cups in front of the banner), `cupSize.webp` (size comparison), `bg.webp`. `event.webp` is a stock dessert-table photo, not Paman's product: do not use it. There are no testimonials, review counts, sales figures or press; do not invent any.

## Product Principles

1. Get people to the stall: price, hours and location are never more than a glance away.
2. Show the real thing: Paman's own cups, stall and banner, never borrowed imagery.
3. Speak like the stall does: plain, warm Malay, no hype.
4. Phone first: most visitors are on a phone, often standing nearby.
