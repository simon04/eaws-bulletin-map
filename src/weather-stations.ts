import { GeoJSON } from "ol/format";
import VectorSource from "ol/source/Vector";
import VectorLayer from "ol/layer/Vector";
import CircleStyle from "ol/style/Circle";
import Stroke from "ol/style/Stroke";
import Fill from "ol/style/Fill";
import Style from "ol/style/Style";
import "@albina-euregio/linea";
import { ALBINA } from "@albina-euregio/linea/providers";
import Feature, { type FeatureLike } from "ol/Feature";

export const WeatherStationSymbol = Symbol();

export async function getWeatherStationsLayer() {
  const listing = await ALBINA.fetchStationListing();
  const format = new GeoJSON({ featureProjection: "EPSG:3857" });
  const features = listing.features.map(({ id, geometry, properties }) => {
    const { name, dataProviderID, dataURLs } = properties;
    // only the properties needed by <linea-plot>; dataURLs: last week, last months, all winters
    const station = {
      type: "Feature",
      id,
      geometry,
      properties: { name, dataProviderID, dataURLs },
    };
    const feature = format.readFeature({
      type: "Feature",
      id,
      geometry,
      properties: {},
    }) as Feature;
    feature.set("$type", WeatherStationSymbol);
    feature.set("station", station);
    return feature;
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
  p.style.overflow = "hidden auto";
  p.setAttribute("features", JSON.stringify([feature.get("station")]));
  p.setAttribute("showtitle", "1");
  p.setAttribute("showdatepicker", "1");
  return p;
}
