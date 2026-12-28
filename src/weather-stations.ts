import { GeoJSON } from "ol/format";
import VectorSource from "ol/source/Vector";
import VectorLayer from "ol/layer/Vector";
import CircleStyle from "ol/style/Circle";
import Stroke from "ol/style/Stroke";
import Fill from "ol/style/Fill";
import Style from "ol/style/Style";
import "@albina-euregio/linea";
import { FeatureLike } from "ol/Feature";
import Point from "ol/geom/Point";
import { toLonLat } from "ol/proj";

export const WeatherStationSymbol = Symbol();

export async function getWeatherStationsLayer() {
  const response = await fetch("https://static.avalanche.report/weather_stations/stations.geojson");
  if (!response.ok) throw new Error(`HTTP ${response.status} from ${response.url}`);
  const geojson = await response.json();
  const format = new GeoJSON({ featureProjection: "EPSG:3857" });
  const features = format.readFeatures(geojson);
  features.forEach((f) => {
    f.set("$type", WeatherStationSymbol);
    const id = f.get("LWD-Nummer") ?? f.getId();
    const srcSMET = `https://wiski.tirol.gv.at/lawine/grafiken/smet/woche/${id}.smet.gz`;
    f.set("srcSMET", srcSMET);
  });
  const attributions = [
    '<a target="_blank" href="https://avalanche.report/weather/archive">Weather Station Archive | Avalanche.report</a> (CC BY 4.0)',
    '<a target="_blank" href="https://gitlab.com/albina-euregio/linea">albina-euregio/linea</a> (LGPLv3)',
  ];
  const source = new VectorSource({ features, attributions });

  const image = new CircleStyle({
    stroke: new Stroke({ color: "rgba(49, 163, 84, 0.8)" }),
    fill: new Fill({ color: "rgba(49, 163, 84, 0.5)" }),
    radius: 4,
  });
  const style = new Style({ image });

  const layer = new VectorLayer({ source, style });
  return layer;
}

export function getWeatherStationPopup(feature: FeatureLike): HTMLElement {
  const p = document.createElement("linea-plot");
  p.style.display = "block";
  // explicit size since the popup shrinks to fit; leave space for its tip above/below the station
  p.style.width = "min(80vw, 75vh)";
  p.style.height = "42vh";
  p.style.overflow = "auto";
  const { srcSMET, name } = feature.getProperties();
  const station = {
    type: "Feature",
    id: String(feature.getId() ?? srcSMET),
    geometry: { type: "Point", coordinates: [] as number[] },
    properties: { name: name ?? "", dataProviderID: "ALBINA", dataURLs: [srcSMET] },
  };
  const geometry = feature.getGeometry();
  if (geometry instanceof Point) {
    station.geometry.coordinates = toLonLat(geometry.getCoordinates());
  }
  p.setAttribute("features", JSON.stringify([station]));
  p.setAttribute("showtitle", "1");
  return p;
}
