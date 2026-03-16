// js/map.js

// Map initialization
const map = L.map('map').setView([47.6062, -122.3321], 12); // Seattle coordinates and zoom level

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

// --- Census Tracts Layer (New) ---

// IMPORTANT: Please check your actual GeoJSON file (data/seattle_king_county_income_tracts.geojson)
// for the exact property name that holds the median household income.
// Common names include 'median_household_income', 'DP03_0062E', 'income_estimate', etc.
// If your map doesn't color correctly, verify this property name.
const INCOME_PROPERTY = 'median_household_income'; // <-- Adjust this if needed based on your GeoJSON!

// Function to get color based on median household income
// These income breaks and colors are illustrative. You might adjust them
// based on the actual income distribution of your data for better visualization.
function getColor(d) {
    return d > 120000 ? '#800026' : // Darkest red for highest income
           d > 100000 ? '#BD0026' :
           d > 80000  ? '#E31A1C' :
           d > 60000  ? '#FC4E2A' :
           d > 40000  ? '#FD8D3C' :
           d > 20000  ? '#FEB24C' :
                        '#FFEDA0'; // Lightest yellow for lowest income
}

// Style function for Census Tract GeoJSON features
function tractStyle(feature) {
    return {
        fillColor: getColor(feature.properties[INCOME_PROPERTY]),
        weight: 1, // Border weight
        opacity: 1, // Border opacity
        color: 'white', // Border color
        dashArray: '3', // Dotted border
        fillOpacity: 0.7 // Polygon fill opacity
    };
}

// Optional: Interaction functions for tracts (highlight on hover, zoom on click)
let incomeTractsLayer; // Global variable to hold the GeoJSON layer for tracts

function highlightFeature(e) {
    const layer = e.target;
    layer.setStyle({
        weight: 3,
        color: '#666',
        dashArray: '',
        fillOpacity: 0.9
    });
    if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
        layer.bringToFront();
    }
    // You could update an info box here with `layer.feature.properties`
}

function resetHighlight(e) {
    incomeTractsLayer.resetStyle(e.target);
    // You could clear an info box here
}

function zoomToFeature(e) {
    map.fitBounds(e.target.getBounds());
}

// Function to attach popup and interaction to each tract feature
function onEachTractFeature(feature, layer) {
    let popupContent = `<b>Census Tract:</b> ${feature.properties.NAME || 'N/A'}<br>`;
    if (feature.properties[INCOME_PROPERTY] !== undefined) {
        popupContent += `<b>Median Income:</b> $${feature.properties[INCOME_PROPERTY].toLocaleString()}`;
    } else {
        popupContent += `<b>Median Income:</b> N/A`;
    }
    layer.bindPopup(popupContent);

    // Add interaction listeners
    layer.on({
        mouseover: highlightFeature,
        mouseout: resetHighlight,
        click: zoomToFeature
    });
}

// Load and display Census Tracts GeoJSON
fetch('data/seattle_king_county_income_tracts.geojson')
    .then(response => response.json())
    .then(data => {
        incomeTractsLayer = L.geoJSON(data, {
            style: tractStyle,
            onEachFeature: onEachTractFeature
        }).addTo(map);
        // Add tracts to the map first, so coffee shops (added later) appear on top.
    })
    .catch(error => console.error('Error loading income tracts GeoJSON:', error));


// --- Coffee Shops Layer (Existing, ensure it's loaded after tracts or use bringToFront) ---

let coffeeShopsLayer; // Global variable to hold the GeoJSON layer for coffee shops

fetch('data/seattle_coffee.geojson')
    .then(response => response.json())
    .then(data => {
        coffeeShopsLayer = L.geoJSON(data, {
            pointToLayer: function (feature, latlng) {
                // Use default Leaflet markers for coffee shops
                return L.marker(latlng);
            },
            onEachFeature: function (feature, layer) {
                if (feature.properties && feature.properties.name) {
                    layer.bindPopup(feature.properties.name);
                }
            }
        }).addTo(map);
        // Coffee shops are added last, so they will naturally appear on top of the tracts.
        // If tracts are ever added *after* coffee shops, you would use:
        // coffeeShopsLayer.bringToFront();
    })
    .catch(error => console.error('Error loading coffee shops GeoJSON:', error));


// --- Choropleth Legend (New) ---

const legend = L.control({position: 'bottomright'});

legend.onAdd = function (map) {
    const div = L.DomUtil.create('div', 'info legend');
    // These grades should align with your `getColor` function's breaks
    const grades = [0, 20000, 40000, 60000, 80000, 100000, 120000];
    const labels = [];
    let from, to;

    div.innerHTML = '<b>Median Household Income</b><br>';

    // Loop through our income grades and generate a label with a colored square for each grade.
    for (let i = 0; i < grades.length; i++) {
        from = grades[i];
        to = grades[i + 1];

        labels.push(
            '<i style="background:' + getColor(from + 1) + '"></i> ' +
            '$' + from.toLocaleString() + (to ? '&ndash;$' + to.toLocaleString() : '+'));
    }

    div.innerHTML += labels.join('<br>');
    return div;
};

legend.addTo(map);