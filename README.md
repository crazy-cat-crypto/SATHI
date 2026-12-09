# Saathi

Saathi is a responsive, front-end prototype for planning a trip in Nepal. It brings route discovery, transparent guide requirements, stays, transport, and gear into one calm, locally grounded experience.

## Run locally

```bash
npm install
npm run dev
```

## Build for Cloudflare Pages

- **Build command:** `npm run build`
- **Build output directory:** `dist`

The app is static and uses local mock data only. There is no backend, database, API key, or runtime image dependency. Route content lives in `src/data.js`; the hero photo is locally stored from [Unsplash](https://unsplash.com/license), and destination photos are stored locally from Wikimedia Commons.

### Photo credits

The destination photos are resized copies of these Wikimedia Commons images:

| Asset | Creator | Source | License |
| --- | --- | --- | --- |
| `poon-hill.jpg` | Nir Gurung | [Ghorepani Poon Hill trek](https://commons.wikimedia.org/wiki/File:Ghorepani_poon_hill_trek.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `langtang.jpg` | Q-lieb-in | [Langtang trek landscape](https://commons.wikimedia.org/wiki/File:Langtang_trek_landscape.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `mardi-himal.jpg` | Kuber Rana Magar | [Golden Hour View from Badal Dada](https://commons.wikimedia.org/wiki/File:Golden_Hour_View_from_Badal_Dada_in_Mardi_Himal_Trek.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `kathmandu.jpg` | Bijay Chaurasia | [Kathmandu Durbar Square pagoda](https://commons.wikimedia.org/wiki/File:Historic_Pagoda_Style_Architecture_in_Kathmandu_Durbar_Square-IMG_4069.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `ghandruk.jpg` | Sudeepacharya076 | [A view from Ghandruk](https://commons.wikimedia.org/wiki/File:A_view_from_Ghandruk.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `bardia.jpg` | Sarojpandey | [Grassland of Bardia National Park](https://commons.wikimedia.org/wiki/File:Grassland_of_Bardia_National_Park.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |

## Demo flow

1. Filter routes by trek, hike, or culture, or sort by price, nature, variety, difficulty, or risk.
2. Open a route to see its highlights, price, and verified-review summary.
3. Add it to the trip plan, then toggle lodging, transport, gear, and guide options.
4. Protected-area treks automatically require a guide in the plan.
