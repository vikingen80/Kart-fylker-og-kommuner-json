# Kart-fylker-og-kommuner-json
Kart av Norges fylker og kommuner etter 2024, samlet og fordelt på fylker - topojson som fungerer blant annet i Power BI Shape map

* Basert på geojson-kart utarbeidet av [Robert Hopland](https://github.com/robhop), som igjen er basert på [data fra Kartverket](https://kartkatalog.geonorge.no/)
* Bydeler i Fredrikstad basert på data fra [data fra Kartverket](https://kartkatalog.geonorge.no/)
* Bydeler i Oslo (med og uten marka) fra Oslo kommune
* Bydeler i Stavanger, Bergen og Trondheim fra [SSB](https://kart.ssb.no/)
* Klipping og konvertering er gjort i [Mapshaper](https://mapshaper.org/)
* topojson format som er testet til å fungere i Power BI [Shape map](https://learn.microsoft.com/en-us/power-bi/visuals/desktop-shape-map)
* Klippet etter kystlinje
* Egne kart med georgrafiske inndelinger for:
  * Akershus, Buskerud og Østfold sammen
  * Akershus, Buskerud og Østfold med Oslo
  * Akershus og Oslo sammen
* Kart med fylker og kommuner inkludert Svalbard, også kompaktversjoner hvor Svalbard er nedskalert og flyttet for mer hensiktsmessig visning. Hjertelig takk til Nadja! OBS!: Ikke egnet for navigasjon. 

Åpne [den lille Norge-appen](index.html) i nettleseren for vær, snarvei til høy- og lavvann og et søkbart kartbibliotek. Været bruker et søkt sted eller telefonens posisjon etter tillatelse, med data fra Open-Meteo; tidevannstabeller åpnes hos Kartverket.

## Bruk kartfilene i karttjenester

De fleste kartfilene i rotmappen med filendelsen `.json` er TopoJSON, testet for Power BI Shape Map. Unntaket `Grunnkretser_Østfold.json` er allerede GeoJSON. Mange GIS- og webkarttjenester bruker GeoJSON:

* **Power BI Shape Map:** bruk TopoJSON-filene (`.json`) i rotmappen.
* **QGIS, ArcGIS og webkartbiblioteker som Leaflet, MapLibre og Mapbox:** bruk GeoJSON-filene (`.geojson`) i `geojson/`, eller `Grunnkretser_Østfold.json`. I `geojson/` finnes blant annet fylkes-, kommune- og landskart.
* **Andre TopoJSON-filer:** åpne filen i [Mapshaper](https://mapshaper.org/), velg **Export** og eksporter som GeoJSON. GeoJSON-filen kan deretter åpnes eller lastes opp i karttjenesten.

Kart med Svalbard flyttet eller nedskalert er laget for visning, ikke navigasjon.

* TO DO: 
* ~~kart over bydeler, men her må vi få tak i kartdata fra kommunene som ikke har gjort det tilgjengelig (dvs alle utenom Fredrikstad)~~
* ~~Fylkesinndelinger inkludert Svalbard~~
* ~~Fylkesinndelinger inkludert Svalbard, med svalbard nedskalert og flyttet til utenfor Lofoten~~
* ~~Kommuneinndelinger inkludert Svalbard~~
* ~~Kommuneinndelinger inkludert Svalbard, med svalbard nedskalert og flyttet til utenfor Lofoten~~
