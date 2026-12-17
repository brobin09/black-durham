# Black Durham (1919–1965)

**Live site**
https://brobin09.github.io/black-durham/

> **Draft built with AI — unchecked by a historian.** Built using the Source-Centered Distant Reading workflow from eight *Hill's Durham City Directories* (1919–20, 1930, 1936–37, 1940, 1950, 1955, 1960, 1965) and a 250-issue local *Carolina Times* archive (1937–1977). Do not cite figures or matches without verifying against the original directory page or newspaper scan.

## Local preview

Run `python3 -m http.server 8000` from the repository and open http://localhost:8000/. No build step is required. The street maps include Leaflet 1.9.4 with its license. Background tiles and external collections require an internet connection.

Try `map.html?focus=hayti&year=1936-37` or `institutions.html?q=White+Rock`. The map URL follows directory and neighborhood button selections. Manual pans and zooms are temporary.

## Pages Included
- `index.html` — Photographic exhibition, archive search, directory timeline, USGS comparison and data downloads
- `map.html` — Eight-edition interactive Durham block map with vanished Hayti & Walltown street traces
- `hayti-corridor.html` — House-by-house walk along 18 corridors (1919–1965)
- `institutions.html` — 760 institution files (599 shown by default) cross-referenced with *The Carolina Times*
- `threads.html` — Four historical threads & where they join
- `notebook.html` — Browser-local Historian Commentary Notebook with Markdown/JSON export
- `terrain.html` — Black Durham in 3D (USGS 3DEP LiDAR elevation, historic & modern USGS topo crossfade, 37 pins, 12-stop guided tour)
- `updates.html` — Build updates & operational stop log

## Sources & Credits
- **Streets:** US Census Bureau TIGER/Line 2024 Durham County (public domain), augmented with 12 approximate vanished Hayti street traces and 5 verified renames.
- **Terrain & Maps:** USGS 3DEP Bare-Earth LiDAR, USGS Historical Topo (1:24k), USGS US Topo (2026), and OpenStreetMap contributors.
- **Audio (3D page):** Kevin MacLeod (incompetech.com), CC BY 4.0 (credits in the 3D `?` About popover).
- **Directories & Press:** Original directory PDFs and full newspaper text are excluded from this repository.

## Exhibition sources

The exhibition features Jack Delano’s Durham images from the Library of Congress FSA/OWI Collection. See [the ushers’ portrait](https://www.loc.gov/item/2017790846/), [a Durham street](https://www.loc.gov/resource/fsa.8c02458/) and [Sunday morning](https://www.loc.gov/resource/fsa.8c02495/). The images illustrate the city and do not identify the specific institutions discussed in the stories.

The map comparison uses the two USGS images embedded in terrain.html. The older quadrangle has no confirmed date in the project. The archive search is a static snapshot of the institutional records, 1,414 newspaper excerpts, people and corridor transcriptions. It does not search complete newspaper scans. Corridor links use the edition and zero-based array position. If rebuilding the source data, refresh the index and timeline in index.html together with the corridor page.
