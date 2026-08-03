/*=========================================================
  DISASTER MANAGEMENT SYSTEM
  map.js - PART 1
=========================================================*/

"use strict";

/*=========================================================
     SHELTER DATABASE
     =========================================================*/

let shelters = [];

async function fetchShelters() {
  try {
    const response = await fetch("data/shelters.json");
    const data = await response.json();
    shelters = data.shelters || [];
  } catch (error) {
    console.error("Failed to fetch shelters:", error);
    shelters = [];
  }
}

/*=========================================================
    DOM ELEMENTS
=========================================================*/

const shelterContainer =
    document.getElementById("shelterContainer");

const mapElement =
    document.getElementById("map");

/*=========================================================
    CREATE SHELTER CARD
=========================================================*/

function createShelterCard(shelter) {

    return `

        <div class="shelter-card animate-on-scroll">

            <h3>${shelter.name}</h3>

            <p>

                <strong>Type :</strong>

                ${shelter.type}

            </p>

            <p>

                <strong>Address :</strong>

                ${shelter.address}

            </p>

            <p>

                <strong>Capacity :</strong>

                ${shelter.capacity}

            </p>

            <span class="status">

                ${shelter.status}

            </span>

            <button
                class="btn btn-primary"
                onclick="focusShelter(${shelter.id})">

                View On Map

            </button>

        </div>

    `;

}

/*=========================================================
    RENDER SHELTERS
=========================================================*/

function renderShelters() {

    if (!shelterContainer) return;

    shelterContainer.innerHTML = "";

    shelters.forEach(shelter => {

        shelterContainer.innerHTML +=

            createShelterCard(shelter);

    });

}

/*=========================================================
    MAP VARIABLES
=========================================================*/

let map;

let markers = [];

/*=========================================================
    INITIALIZE MAP
=========================================================*/

function initMap() {

    if (!mapElement) return;

    map = L.map("map").setView(

        [17.3850, 78.4867],

        11

    );

    L.tileLayer(

        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",

        {

            maxZoom: 19,

            attribution: "&copy; OpenStreetMap"

        }

    ).addTo(map);

}

/*=========================================================
     PAGE LOAD
     =========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    async () => {

        await fetchShelters();

        renderShelters();

        initMap();

    }

);

/*=========================================================
    END OF PART 1
=========================================================*/



/*=========================================================
  DISASTER MANAGEMENT SYSTEM
  map.js - PART 2
=========================================================*/

"use strict";

/*=========================================================
    ADD SHELTER MARKERS
=========================================================*/

function addShelterMarkers() {

    if (!map) return;

    markers.forEach(marker => {

        map.removeLayer(marker);

    });

    markers = [];

    shelters.forEach(shelter => {

        const marker = L.marker([

            shelter.lat,

            shelter.lng

        ]).addTo(map);

        marker.bindPopup(`

            <div class="map-popup">

                <h3>${shelter.name}</h3>

                <p><strong>Type:</strong> ${shelter.type}</p>

                <p><strong>Address:</strong> ${shelter.address}</p>

                <p><strong>Capacity:</strong> ${shelter.capacity}</p>

                <p><strong>Status:</strong> ${shelter.status}</p>

            </div>

        `);

        markers.push(marker);

    });

}

/*=========================================================
    FOCUS ON SHELTER
=========================================================*/

function focusShelter(id) {

    const shelter = shelters.find(item =>

        item.id === id

    );

    if (!shelter || !map) return;

    map.setView(

        [

            shelter.lat,

            shelter.lng

        ],

        15,

        {

            animate: true,

            duration: 1.5

        }

    );

    markers.forEach(marker => {

        const position = marker.getLatLng();

        if (

            position.lat === shelter.lat &&

            position.lng === shelter.lng

        ) {

            marker.openPopup();

        }

    });

}

/*=========================================================
    USER CURRENT LOCATION
=========================================================*/

function locateUser() {

    if (!navigator.geolocation) {

        alert("Geolocation is not supported.");

        return;

    }

    navigator.geolocation.getCurrentPosition(

        position => {

            const latitude =

                position.coords.latitude;

            const longitude =

                position.coords.longitude;

            map.setView(

                [

                    latitude,

                    longitude

                ],

                14

            );

            L.marker([

                latitude,

                longitude

            ])

            .addTo(map)

            .bindPopup("📍 Your Current Location")

            .openPopup();

        },

        () => {

            alert(

                "Unable to access your location."

            );

        }

    );

}

/*=========================================================
    ROUTE PREPARATION
=========================================================*/

function prepareRoute(id) {

    const shelter = shelters.find(item =>

        item.id === id

    );

    if (!shelter) return;

    console.log(

        `Preparing route to ${shelter.name}`

    );

}

/*=========================================================
    LOCATION BUTTON
=========================================================*/

const locationButton =

    document.getElementById("locateMe");

if (locationButton) {

    locationButton.addEventListener(

        "click",

        locateUser

    );

}

/*=========================================================
    INITIALIZE MARKERS
=========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    () => {

        addShelterMarkers();

    }

);

/*=========================================================
    GLOBAL FUNCTIONS
=========================================================*/

window.focusShelter = focusShelter;
window.locateUser = locateUser;
window.prepareRoute = prepareRoute;

/*=========================================================
    END OF PART 2
=========================================================*/



/*=========================================================
  DISASTER MANAGEMENT SYSTEM
  map.js - PART 3
=========================================================*/

"use strict";

/*=========================================================
    SEARCH SHELTERS
=========================================================*/

const shelterSearch =
    document.getElementById("shelterSearch");

function searchShelters(keyword) {

    keyword = keyword.toLowerCase().trim();

    const filtered = shelters.filter(shelter =>

        shelter.name.toLowerCase().includes(keyword) ||

        shelter.address.toLowerCase().includes(keyword) ||

        shelter.type.toLowerCase().includes(keyword)

    );

    renderFilteredShelters(filtered);

}

/*=========================================================
    FILTER SHELTERS
=========================================================*/

const shelterFilter =
    document.getElementById("shelterFilter");

function filterShelters(type) {

    if (type === "all") {

        renderFilteredShelters(shelters);

        return;

    }

    const filtered = shelters.filter(shelter =>

        shelter.type.toLowerCase() ===

        type.toLowerCase()

    );

    renderFilteredShelters(filtered);

}

/*=========================================================
    RENDER FILTERED SHELTERS
=========================================================*/

function renderFilteredShelters(data) {

    if (!shelterContainer) return;

    shelterContainer.innerHTML = "";

    data.forEach(shelter => {

        shelterContainer.innerHTML +=

            createShelterCard(shelter);

    });

}

/*=========================================================
    DISTANCE CALCULATION
=========================================================*/

function calculateDistance(

    lat1,

    lon1,

    lat2,

    lon2

) {

    const R = 6371;

    const dLat =

        (lat2 - lat1) * Math.PI / 180;

    const dLon =

        (lon2 - lon1) * Math.PI / 180;

    const a =

        Math.sin(dLat / 2) ** 2 +

        Math.cos(lat1 * Math.PI / 180) *

        Math.cos(lat2 * Math.PI / 180) *

        Math.sin(dLon / 2) ** 2;

    const c =

        2 *

        Math.atan2(

            Math.sqrt(a),

            Math.sqrt(1 - a)

        );

    return R * c;

}

/*=========================================================
    FIND NEAREST SHELTER
=========================================================*/

function findNearestShelter(

    userLat,

    userLng

) {

    let nearest = null;

    let shortestDistance = Infinity;

    shelters.forEach(shelter => {

        const distance = calculateDistance(

            userLat,

            userLng,

            shelter.lat,

            shelter.lng

        );

        if (distance < shortestDistance) {

            shortestDistance = distance;

            nearest = shelter;

        }

    });

    if (nearest) {

        highlightMarker(nearest.id);

        focusShelter(nearest.id);

        alert(

            `Nearest Shelter:\n\n${nearest.name}\nDistance: ${shortestDistance.toFixed(2)} km`

        );

    }

}

/*=========================================================
    HIGHLIGHT MARKER
=========================================================*/

function highlightMarker(id) {

    const shelter = shelters.find(item =>

        item.id === id

    );

    if (!shelter) return;

    markers.forEach(marker => {

        const point = marker.getLatLng();

        if (

            point.lat === shelter.lat &&

            point.lng === shelter.lng

        ) {

            marker.openPopup();

        }

    });

}

/*=========================================================
    SEARCH EVENTS
=========================================================*/

if (shelterSearch) {

    shelterSearch.addEventListener(

        "keyup",

        e => {

            searchShelters(e.target.value);

        }

    );

}

if (shelterFilter) {

    shelterFilter.addEventListener(

        "change",

        e => {

            filterShelters(e.target.value);

        }

    );

}

/*=========================================================
    END OF PART 3
=========================================================*/



/*=========================================================
  DISASTER MANAGEMENT SYSTEM
  map.js - PART 4
=========================================================*/

"use strict";

/*=========================================================
    LOCAL STORAGE
=========================================================*/

const LOCATION_KEY = "disaster_last_location";

function saveLastLocation(lat, lng) {

    localStorage.setItem(

        LOCATION_KEY,

        JSON.stringify({

            lat,

            lng

        })

    );

}

function loadLastLocation() {

    const data =

        localStorage.getItem(LOCATION_KEY);

    if (!data) return null;

    try {

        return JSON.parse(data);

    }

    catch {

        return null;

    }

}

/*=========================================================
    OPEN ROUTE IN GOOGLE MAPS
=========================================================*/

function openRoute(id) {

    const shelter = shelters.find(item =>

        item.id === id

    );

    if (!shelter) return;

    const url =

`https://www.google.com/maps/dir/?api=1&destination=${shelter.lat},${shelter.lng}`;

    window.open(

        url,

        "_blank"

    );

}

/*=========================================================
    REFRESH MAP
=========================================================*/

function refreshMap() {

    if (!map) return;

    map.invalidateSize();

    addShelterMarkers();

    console.log("Map refreshed.");

}

/*=========================================================
    FULLSCREEN MAP
=========================================================*/

function toggleFullscreenMap() {

    const container =

        document.getElementById("map");

    if (!container) return;

    if (!document.fullscreenElement) {

        container.requestFullscreen();

    }

    else {

        document.exitFullscreen();

    }

}

/*=========================================================
    EXPORT SHELTER DATA
=========================================================*/

function exportShelters() {

    const blob = new Blob(

        [

            JSON.stringify(

                shelters,

                null,

                4

            )

        ],

        {

            type: "application/json"

        }

    );

    const url =

        URL.createObjectURL(blob);

    const link =

        document.createElement("a");

    link.href = url;

    link.download =

        "shelters.json";

    link.click();

    URL.revokeObjectURL(url);

}

/*=========================================================
    BUTTON EVENTS
=========================================================*/

document
    .getElementById("refreshMap")
    ?.addEventListener(

        "click",

        refreshMap

    );

document
    .getElementById("fullscreenMap")
    ?.addEventListener(

        "click",

        toggleFullscreenMap

    );

document
    .getElementById("exportShelters")
    ?.addEventListener(

        "click",

        exportShelters

    );

/*=========================================================
    SAVE LOCATION
=========================================================*/

if (navigator.geolocation) {

    navigator.geolocation.getCurrentPosition(

        position => {

            saveLastLocation(

                position.coords.latitude,

                position.coords.longitude

            );

        }

    );

}

/*=========================================================
    RESTORE LAST LOCATION
=========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    () => {

        const last =

            loadLastLocation();

        if (last && map) {

            map.setView(

                [

                    last.lat,

                    last.lng

                ],

                13

            );

        }

    }

);

/*=========================================================
    GLOBAL FUNCTIONS
=========================================================*/

window.openRoute = openRoute;
window.refreshMap = refreshMap;
window.exportShelters = exportShelters;
window.toggleFullscreenMap = toggleFullscreenMap;
window.findNearestShelter = findNearestShelter;

/*=========================================================
    END OF map.js
=========================================================*/