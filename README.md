# Lab-08-LLM-assisted-Spatial-Analysis-and-Web-Mapping

# Seattle Coffee Shops and Income Visualization

## Overview

This project demonstrates how Large Language Models (LLMs) can assist with spatial data processing and web map development. Using an LLM-assisted workflow, I retrieved spatial datasets, cleaned and transformed them in Google Colab, and built an interactive web map using Leaflet.

The final web map visualizes two spatial datasets:

- **Seattle coffee shop locations** (point data)
- **Median household income by Census tract** (polygon data)

By combining these layers, the map allows users to explore spatial patterns between coffee shop distribution and neighborhood income levels in Seattle.

---

## Project Workflow

This project follows a multi-stage workflow that integrates data processing and web mapping.

### 1. Data Retrieval and Processing (Google Colab)

Using an LLM-assisted prompt workflow, Python scripts were generated to:

- Retrieve **Census tract median household income** using the U.S. Census API
- Download the **King County Census tract shapefile**
- Merge income data with tract geometries using the `GEOID` field
- Export the processed dataset as a **GeoJSON file**

Additionally, coffee shop location data was collected and saved as:
seattle_coffee.geojson

---

### 2. Web Map Development

The interactive web map was built using **Leaflet.js**, a lightweight JavaScript library for interactive mapping.

The map includes:

- A **choropleth layer** representing median household income by Census tract
- **Point markers** representing coffee shop locations
- Interactive **popups and tooltips**
- **Layer controls** for toggling datasets
- A **legend** explaining the symbology

This structure enables users to visually explore relationships between economic conditions and coffee shop locations across Seattle neighborhoods.

---

## Project Structure
web-gis-project/
│
├── index.html
│
├── css/
│ └── style.css
│
├── js/
│ └── map.js
│
├── data/
│ ├── seattle_coffee.geojson
│ └── seattle_king_county_income_tracts.geojson
│
└── README.md

---

### File Descriptions

**index.html**
Main entry point of the web application. Loads Leaflet, project styles, and JavaScript.

**css/style.css**
Defines layout and visual styling for the map, title, and legend.

**js/map.js**
Contains the main mapping logic including:

- map initialization
- loading GeoJSON datasets
- choropleth styling
- popups and tooltips
- layer control

**data/seattle_coffee.geojson**
Point dataset containing coffee shop locations in Seattle.

**data/seattle_king_county_income_tracts.geojson**
Polygon dataset containing median household income values for Census tracts in King County.


---

## Technologies Used

- **Leaflet.js** – interactive web mapping
- **GeoJSON** – spatial data format
- **Python (Google Colab)** – spatial data processing
- **GeoPandas** – geospatial data analysis
- **Folium** – preliminary map visualization
- **U.S. Census API** – demographic data

---

## Key Learning Outcomes

This project demonstrates how LLMs can assist in spatial analysis workflows by:

- generating Python scripts for spatial data processing
- assisting with debugging and troubleshooting
- supporting rapid development of web GIS applications
- enabling iterative improvement through prompt engineering

Through this workflow, LLMs acted as a **development assistant**, helping bridge the gap between data processing and interactive web mapping.

---

## Future Improvements

Possible enhancements include:

- adding coffee shop density analysis
- clustering markers for better visualization
- implementing income filtering tools
- integrating additional socioeconomic datasets
- deploying the map using **GitHub Pages**

---

## Author

**Benni Wang**
GEOG 458 – Advanced Digital Geographies
University of Washington

