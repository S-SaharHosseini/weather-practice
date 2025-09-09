import React, { useLayoutEffect } from "react";
import * as am5 from "@amcharts/amcharts5";
import * as am5map from "@amcharts/amcharts5/map";
import am5geodata_worldLow from "@amcharts/amcharts5-geodata/worldLow";
import am5themes_Animated from "@amcharts/amcharts5/themes/Animated";

const WorldMap = ({ onSelectCountry }) => {
  useLayoutEffect(() => {
    let root = am5.Root.new("mapdiv");

    root.setThemes([am5themes_Animated.new(root)]);

    let chart = root.container.children.push(
      am5map.MapChart.new(root, {
        panX: "translateX",
        panY: "translateY",
        projection: am5map.geoMercator(),
      })
    );

    let polygonSeries = chart.series.push(
      am5map.MapPolygonSeries.new(root, {
        geoJSON: am5geodata_worldLow,
        exclude: ["AQ"], 
      })
    );

    polygonSeries.mapPolygons.template.setAll({
      tooltipText: "{name}",
      interactive: true,
      fill: am5.color(0xffffff),
    });

    polygonSeries.mapPolygons.template.states.create("hover", {
      fill: am5.color(0xf1f5f9),
    });

  
    polygonSeries.mapPolygons.template.events.on("click", (ev) => {
      const countryName = ev.target.dataItem.dataContext.name;
      if (onSelectCountry) {
        onSelectCountry(countryName);
      }
    });

    return () => {
      root.dispose();
    };
  }, [onSelectCountry]);

  return <div id="mapdiv" style={{ width: "100%", height: "320px" }}></div>;
};

export default WorldMap;
