# Animation components (saved for reuse)

All live in `frontend/src/components/ui/`. Each is a self-contained client component; copy it to any
page and pass props. The previous home page, with all of them in place, is kept at **`/lab/home-v1`**
(`frontend/src/app/lab/home-v1/page.tsx`, not indexed by search engines).

| Component | File | What it is | Needs |
| --- | --- | --- | --- |
| Lycoris Specimen (**now on home**) | `lycoris-specimen.tsx` + `lycoris-props.ts` | Scroll-scrubbed, 6 frames. `model="props"`: a different red-chrome object per frame (mic, camera, laptop, phone, social tiles, chat); `model="flower"` is the original spider lily | wrapper: `home/BloomHero.tsx`; preview at `/lab/object-previews` |
| Helix Ribbon Hero | `helix-ribbon-hero.tsx` | Headline splits, a 3D ribbon of cards spins past, cards land in a captioned grid | images (3:2), Anton + Inter Tight |
| Silk Banner | `silk-banner.tsx` | Full-screen WebGL satin shader behind a headline | none |
| Tubes Cursor | `tubes-cursor.tsx` | Glowing tubes that follow the pointer, click to recolour | `threejs-components@0.0.19` |
| Tunnel Gallery | `tunnel-gallery.tsx` | Two fanned stacks of cards in 3D, slow drift, arrows step it | images (portrait) |
| Ember Field | `ember-field.tsx` | Faint red streaks on a dark field; meant to sit behind other sections | none |

Home-page wrappers with Podversal content: `frontend/src/components/home/`
(`BloomHero`, `HomeHero` = silk banner + helix, `StudioInventory` = tunnel, `TubesCta`).

## Using one on another page

```tsx
import TunnelGallery from "@/components/ui/tunnel-gallery";

<TunnelGallery items={[{ src: "/studio/s3.jpg", title: "Microphone" }, /* … */]} title="Our studio" />
```

Notes
- Sections that pin (Lycoris, Helix) are tall: they need nothing above them with `overflow: hidden`.
- Lycoris: pass `groups` for a hoverable list, `facts` + `ligatureHref` for a contact finale,
  `finaleScale` below 1 for longer words, `editable={false}` on a company site.
- Heavy 3D (Lycoris, Tunnel) runs smoothly on a real GPU; software-rendered browsers will look slow.
