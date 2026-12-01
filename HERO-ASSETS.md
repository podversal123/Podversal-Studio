# Hero footage: what is needed

The hero scrubs a short clip with the scroll (scroll down: the clip moves forward, scroll up: it moves back).
The mechanism is built and tested. What decides whether it looks premium is the footage itself.

Right now the hero uses placeholders made from files already in the project:

| Chapter | Placeholder now | What it should be |
| --- | --- | --- |
| We build, we grow | a client podcast clip | a short montage of your best work (sites, apps, reels) |
| Websites that sell | recording of our own service page | **screen recording of a real client website**, scrolling |
| Design that ships | recording of our own service page | **screen recording of a real app / Figma prototype** |
| Content that travels | a client podcast clip | **a reel / ad / social video you made for a client** |
| Leads, not likes | (typographic list, no clip) | optional: a short clip of a dashboard or results screen |

## Specs

- 6 to 10 seconds each, no audio needed
- Landscape 16:9, 1920 x 1080 or larger (vertical 9:16 also works for the app and the reel)
- Screen recordings: browser window hidden, only the site or app visible, scroll slowly and steadily
- Nothing confidential: client logos are fine only if the client agreed
- Put them in `frontend/public/hero/` named `1-intro.mp4`, `2-websites.mp4`, `3-apps.mp4`, `4-content.mp4`

I convert them for scrubbing (every frame a keyframe, about 4 MB each), so the originals can be any size.
