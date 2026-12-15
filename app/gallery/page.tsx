import type { Metadata } from "next";
import { RESERVEGO_URL } from "@/lib/site";

const TITLE = "Gallery: Rooftop, Food & Craft Beer | Stories Brew Garden Yelahanka";
const DESCRIPTION =
  "Photos of the rooftop, the food, the crafted beers, the ambience, the kids' play area and the private dining space at Stories Brew Garden, Yelahanka.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/gallery",
  },
};

// Real shoot first (Oct 2026, 1600px); older interim shots kept only where the shoot has no equal (bar, kids, private dining).
const SETS = [
  { label: "Glasshouse", src: "/photos/glasshouse-day.webp", w: 1600, h: 1066, alt: "The glasshouse dining room at Stories Brew Garden, Yelahanka, in daylight" },
  { label: "Food", src: "/photos/food-spread.webp", w: 1280, h: 1600, alt: "A spread of small plates and biryani on a green marble table" },
  { label: "Rooftop", src: "/photos/rooftop-mural-night.webp", w: 1600, h: 1067, alt: "The rooftop at night beside a large painted face mural" },
  { label: "Dining Hall", src: "/photos/dining-hall-day.webp", w: 1600, h: 1067, alt: "The indoor dining hall with sofa booths under lit wooden pillars" },
  { label: "Food", src: "/photos/food-dim-sum.webp", w: 1280, h: 1600, alt: "Dim sum in bamboo baskets with dipping sauces" },
  { label: "Glasshouse by Night", src: "/photos/glasshouse-night.webp", w: 1600, h: 1067, alt: "The glasshouse at night with candlelit tables" },
  { label: "Food", src: "/photos/food-avocado-pani-puri.webp", w: 1280, h: 1600, alt: "Avocado pani puri served in shot glasses" },
  { label: "Rooftop", src: "/photos/rooftop-canopy-night.webp", w: 1280, h: 1600, alt: "Rooftop tables under a lit canopy with the city behind" },
  { label: "Food", src: "/photos/food-malabari-biryani.webp", w: 1280, h: 1600, alt: "Potli-style Malabari chicken biryani on a leaf" },
  { label: "Lounge", src: "/photos/glasshouse-lounge-night.webp", w: 1600, h: 1067, alt: "The lounge corner of the glasshouse at night, framed by plants" },
  { label: "Food", src: "/photos/food-broccoli-almond-bisque.webp", w: 1280, h: 1600, alt: "Broccoli almond bisque being poured at the table" },
  { label: "Glasshouse", src: "/photos/glasshouse-day-tables.webp", w: 1600, h: 1067, alt: "Rattan chairs and tables in the sunlit glasshouse" },
  { label: "Food", src: "/photos/food-cottage-cheese-kiev.webp", w: 1280, h: 1600, alt: "Cottage cheese à la Kiev being plated" },
  { label: "Dining Hall", src: "/photos/dining-hall-night.webp", w: 1600, h: 1067, alt: "The dining hall in the evening, with warm pillar lights" },
  { label: "Food", src: "/photos/food-chicken-dabba.webp", w: 1280, h: 1600, alt: "The three-way chicken dabba in a painted tiffin box" },
  { label: "Entrance", src: "/photos/entrance-stories-sign.webp", w: 1600, h: 1067, alt: "The entrance with the Stories sign and the play area" },
  { label: "Food", src: "/photos/food-noodle-bowl.webp", w: 1280, h: 1600, alt: "A bowl of noodles with a papad and edible flowers" },
  { label: "Garden Room", src: "/photos/garden-room-night-city.webp", w: 1600, h: 1073, alt: "The garden room at night with city lights through the windows" },
  { label: "Bar", src: "/photos/bar-taps.webp", w: 1600, h: 1073, alt: "The bar counter with craft beer taps and high stools" },
  { label: "Terrace", src: "/photos/open-terrace-day.webp", w: 1600, h: 1073, alt: "High tables on the open terrace beside a green wall" },
  { label: "Ambience", src: "/photos/lotus-lamps-mural-evening.webp", w: 1600, h: 1073, alt: "Red lotus lamps and a large face mural over the dining area in the evening" },
  { label: "Garden Room", src: "/photos/garden-room-day.webp", w: 1600, h: 1073, alt: "The garden room by day, with a leaf-print ceiling and sage chairs" },
  { label: "Terrace", src: "/photos/tiled-roof-terrace.webp", w: 1600, h: 1073, alt: "The tiled-roof terrace with planters and dining tables" },
  { label: "Ambience", src: "/photos/face-mural-red-chairs.webp", w: 1073, h: 1600, alt: "A black-and-white face mural above red armchairs and a chevron floor" },
  { label: "Dining", src: "/photos/mural-seating-day.webp", w: 1600, h: 1073, alt: "Rattan chairs and booth seating beside the mural by day" },
  { label: "Rooftop", src: "/photos/rooftop-city-view.webp", w: 680, h: 453, alt: "Rooftop seating at Stories Brew Garden, Yelahanka, with the North Bengaluru skyline behind" },
  { label: "Date Nights", src: "/photos/rooftop-dusk-sky.webp", w: 680, h: 453, alt: "A rooftop table for a date night against a dusk sky" },
  { label: "Crafted Beers", src: "/photos/bar-counter.webp", w: 680, h: 453, alt: "The craft beer bar counter with seating" },
  { label: "Drinks", src: "/photos/bar-interior.webp", w: 680, h: 453, alt: "The cocktail bar area with pendant lighting" },
  { label: "Ambience", src: "/photos/ambience-lights.webp", w: 680, h: 453, alt: "Woven pendant lights over a mural in the restaurant" },
  { label: "Events", src: "/photos/private-dining.webp", w: 680, h: 453, alt: "The private dining room, used for parties and corporate dinners" },
  { label: "Celebrations", src: "/photos/kids-play.webp", w: 680, h: 453, alt: "The kids' play area with a ball pit and jungle mural" },
];

export default function GalleryPage() {
  return (
    <main id="main">
      <div className="hero">
        <div className="sun" aria-hidden="true" />
        <div className="wrap">
          <h1 className="eyebrow rise">Gallery: Stories Brew Garden, Yelahanka</h1>
          <p className="display rise">
            A Glimpse
            <br />
            of Stories
          </p>
          <p className="lede rise">
            Get a glimpse of the experience before you arrive.
          </p>
        </div>
      </div>
      <section>
        <div className="wrap">
          <div className="gal">
            {SETS.map((s) => (
              <div className="shot sq" key={s.src}>
                <img
                  src={s.src}
                  width={s.w}
                  height={s.h}
                  loading="lazy"
                  decoding="async"
                  alt={s.alt}
                />
                <span>{s.label}</span>
              </div>
            ))}
          </div>
          <div className="btn-row">
            <a className="btn" href={RESERVEGO_URL} target="_blank" rel="noopener">
              Book a Table
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
