# The Goerzen family tree

An interactive family tree: a fan chart, a page for every person, the whole tree, a map with a year slider, and a timeline.

It is a plain static site with no build step. To run it on your own computer:

    python3 -m http.server

then open http://localhost:8000.

## Where things are

| Path | What it holds |
|---|---|
| `data/people.json` | Everyone: name, birth and death, relationship to David (`r`), notes (`note`), sources (`url`) |
| `data/families.json` | Couples and their children, by person id |
| `data/places.json` | Place names with latitude, longitude and how exact they are (0 exact, 1 approximate, 2 region only) |
| `data/map.json` | Coastlines, rivers and borders from Natural Earth (public domain) |
| `js/app.js` | Pages, search, fan chart. `js/treeup.js` draws the big tree and `js/tree.js` handles moving around it, `js/map.js` the map |
| `css/site.css` | All styling |

## Living people

This repository is public. Living people and recent deaths appear only as "Private relative". Before adding anyone born in 1916 or later, check that a death is recorded.

Fonts: Vollkorn and Atkinson Hyperlegible, licences in `fonts/`.
