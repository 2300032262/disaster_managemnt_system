/*=========================================================
  DISASTER MANAGEMENT SYSTEM
  alerts.js - PART 1
=========================================================*/

"use strict";

/*=========================================================
     ALERT DATABASE
     =========================================================*/

let alerts = [];

async function fetchAlerts() {
  try {
    const response = await fetch("data/alerts.json");
    const data = await response.json();
    alerts = data.alerts || [];
  } catch (error) {
    console.error("Failed to fetch alerts:", error);
    alerts = [];
  }
}

/*=========================================================
    DOM ELEMENTS
=========================================================*/

const alertContainer =
    document.getElementById("alertsContainer");

const alertSearch =
    document.getElementById("alertSearch");

const alertFilter =
    document.getElementById("alertFilter");

/*=========================================================
    ALERT BADGE COLOR
=========================================================*/

function getBadge(type) {

    switch (type) {

        case "danger":
            return "badge-danger";

        case "warning":
            return "badge-warning";

        case "info":
            return "badge-info";

        default:
            return "badge-primary";

    }

}

/*=========================================================
    CREATE ALERT CARD
=========================================================*/

function createAlertCard(alert) {

    return `

    <div class="alert-card ${alert.type} animate-on-scroll">

        <div class="alert-header">

            <span class="badge ${getBadge(alert.type)}">

                ${alert.type.toUpperCase()}

            </span>

            <small>${alert.time}</small>

        </div>

        <h3>${alert.title}</h3>

        <p>${alert.description}</p>

        <div class="alert-footer">

            <i class="fa-solid fa-location-dot"></i>

            <span>${alert.location}</span>

        </div>

    </div>

    `;

}

/*=========================================================
    RENDER ALERTS
=========================================================*/

function renderAlerts(data = alerts) {

    if (!alertContainer) return;

    alertContainer.innerHTML = "";

    data.forEach(alert => {

        alertContainer.innerHTML +=
            createAlertCard(alert);

    });

}

/*=========================================================
     INITIALIZATION
     =========================================================*/

document.addEventListener("DOMContentLoaded", async () => {

    await fetchAlerts();

    renderAlerts();

    updateResultCount(alerts.length);

});

/*=========================================================
    END OF PART 1
=========================================================*/


/*=========================================================
  DISASTER MANAGEMENT SYSTEM
  alerts.js - PART 2
=========================================================*/

"use strict";

/*=========================================================
    SEARCH ALERTS
=========================================================*/

function searchAlerts(keyword) {

    keyword = keyword.toLowerCase().trim();

    const filtered = alerts.filter(alert => {

        return (

            alert.title.toLowerCase().includes(keyword) ||

            alert.description.toLowerCase().includes(keyword) ||

            alert.location.toLowerCase().includes(keyword)

        );

    });

    renderAlerts(filtered);

    updateResultCount(filtered.length);

}

/*=========================================================
    FILTER ALERTS
=========================================================*/

function filterAlerts(type) {

    if (type === "all") {

        renderAlerts(alerts);

        updateResultCount(alerts.length);

        return;

    }

    const filtered = alerts.filter(alert =>

        alert.type === type

    );

    renderAlerts(filtered);

    updateResultCount(filtered.length);

}

/*=========================================================
    SORT ALERTS
=========================================================*/

function sortAlerts(order = "latest") {

    const sorted = [...alerts];

    if (order === "latest") {

        sorted.reverse();

    }

    renderAlerts(sorted);

    updateResultCount(sorted.length);

}

/*=========================================================
    RESULT COUNTER
=========================================================*/

function updateResultCount(count) {

    const result = document.getElementById("alertCount");

    if (!result) return;

    result.textContent = `${count} Alert(s) Found`;

}

/*=========================================================
    SEARCH EVENT
=========================================================*/

if (alertSearch) {

    alertSearch.addEventListener("keyup", e => {

        searchAlerts(e.target.value);

    });

}

/*=========================================================
    FILTER EVENT
=========================================================*/

if (alertFilter) {

    alertFilter.addEventListener("change", e => {

        filterAlerts(e.target.value);

    });

}

/*=========================================================
    SORT DROPDOWN
=========================================================*/

const alertSort =

    document.getElementById("alertSort");

if (alertSort) {

    alertSort.addEventListener("change", e => {

        sortAlerts(e.target.value);

    });

}

/*=========================================================
    REFRESH RESULT COUNT
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    updateResultCount(alerts.length);

});

/*=========================================================
    END OF PART 2
=========================================================*/



/*=========================================================
  DISASTER MANAGEMENT SYSTEM
  alerts.js - PART 3
=========================================================*/

"use strict";

/*=========================================================
    AUTO REFRESH ALERTS
=========================================================*/

function refreshAlerts() {

    renderAlerts();

    updateResultCount(alerts.length);

    console.log("Alerts refreshed.");

}

setInterval(refreshAlerts, 60000);

/*=========================================================
    LIVE ALERT GENERATOR
=========================================================*/

function generateRandomAlert() {

    const samples = [

        {
            title: "Heavy Rain Warning",
            type: "warning",
            location: "Central District",
            description: "Heavy rainfall expected within the next 3 hours."
        },

        {
            title: "Thunderstorm Alert",
            type: "danger",
            location: "North Zone",
            description: "Severe thunderstorms and lightning expected."
        },

        {
            title: "Strong Wind Advisory",
            type: "info",
            location: "Eastern Region",
            description: "Wind speeds may exceed safe limits."
        },

        {
            title: "Landslide Warning",
            type: "danger",
            location: "Hill Area",
            description: "Risk of landslides due to continuous rainfall."
        }

    ];

    const random =

        samples[Math.floor(Math.random() * samples.length)];

    const newAlert = {

        id: Date.now(),

        title: random.title,

        type: random.type,

        location: random.location,

        description: random.description,

        time: "Just Now"

    };

    alerts.unshift(newAlert);

    renderAlerts();

    updateResultCount(alerts.length);

    showAlertToast(newAlert);

}

/*=========================================================
    GENERATE ALERT EVERY 3 MINUTES
=========================================================*/

setInterval(generateRandomAlert, 180000);

/*=========================================================
    TOAST NOTIFICATION
=========================================================*/

function showAlertToast(alert) {

    const toast = document.createElement("div");

    toast.className = `toast ${alert.type}`;

    toast.innerHTML = `

        <strong>New Alert</strong>

        <p>${alert.title}</p>

        <small>${alert.location}</small>

    `;

    document.body.appendChild(toast);

    requestAnimationFrame(() => {

        toast.classList.add("show");

    });

    setTimeout(() => {

        toast.classList.remove("show");

        setTimeout(() => {

            toast.remove();

        }, 400);

    }, 5000);

}

/*=========================================================
    ALERT DETAILS MODAL
=========================================================*/

function openAlertDetails(id) {

    const alert = alerts.find(item => item.id === id);

    if (!alert) return;

    const modal =

        document.getElementById("alertModal");

    const body =

        document.getElementById("alertModalBody");

    if (!modal || !body) return;

    body.innerHTML = `

        <h2>${alert.title}</h2>

        <p><strong>Location:</strong> ${alert.location}</p>

        <p><strong>Status:</strong> ${alert.type}</p>

        <p>${alert.description}</p>

        <small>${alert.time}</small>

    `;

    modal.classList.add("show");

}

/*=========================================================
    CLOSE MODAL
=========================================================*/

const modalClose =

    document.querySelector(".alert-modal-close");

if (modalClose) {

    modalClose.addEventListener("click", () => {

        document
            .getElementById("alertModal")
            ?.classList.remove("show");

    });

}

window.addEventListener("click", event => {

    const modal =

        document.getElementById("alertModal");

    if (event.target === modal) {

        modal.classList.remove("show");

    }

});

/*=========================================================
    END OF PART 3
=========================================================*/



/*=========================================================
  DISASTER MANAGEMENT SYSTEM
  alerts.js - PART 4
=========================================================*/

"use strict";

/*=========================================================
    LOCAL STORAGE
=========================================================*/

const ALERT_STORAGE_KEY = "disaster_alerts";

function saveAlerts() {

    localStorage.setItem(

        ALERT_STORAGE_KEY,

        JSON.stringify(alerts)

    );

}

function loadAlerts() {

    const saved =

        localStorage.getItem(ALERT_STORAGE_KEY);

    if (!saved) return;

    try {

        const data = JSON.parse(saved);

        alerts.length = 0;

        alerts.push(...data);

    }

    catch (error) {

        console.error("Unable to load alerts.", error);

    }

}

/*=========================================================
    EXPORT ALERTS
=========================================================*/

function exportAlerts() {

    const data = JSON.stringify(

        alerts,

        null,

        4

    );

    const blob =

        new Blob([data], {

            type: "application/json"

        });

    const url =

        URL.createObjectURL(blob);

    const link =

        document.createElement("a");

    link.href = url;

    link.download = "disaster-alerts.json";

    link.click();

    URL.revokeObjectURL(url);

}

/*=========================================================
    CLEAR ALERTS
=========================================================*/

function clearAlerts() {

    if (!confirm("Clear all alerts?")) return;

    alerts.length = 0;

    renderAlerts();

    updateResultCount(0);

    saveAlerts();

}

/*=========================================================
    ALERT STATISTICS
=========================================================*/

function alertStatistics() {

    const stats = {

        total: alerts.length,

        danger: alerts.filter(a => a.type === "danger").length,

        warning: alerts.filter(a => a.type === "warning").length,

        info: alerts.filter(a => a.type === "info").length

    };

    console.table(stats);

    return stats;

}

/*=========================================================
    KEYBOARD SHORTCUTS
=========================================================*/

document.addEventListener("keydown", event => {

    if (event.ctrlKey && event.key === "e") {

        event.preventDefault();

        exportAlerts();

    }

    if (event.ctrlKey && event.key === "Delete") {

        event.preventDefault();

        clearAlerts();

    }

    if (event.key === "F5") {

        refreshAlerts();

    }

});

/*=========================================================
    BUTTON EVENTS
=========================================================*/

document
    .getElementById("exportAlerts")
    ?.addEventListener("click", exportAlerts);

document
    .getElementById("clearAlerts")
    ?.addEventListener("click", clearAlerts);

/*=========================================================
    INITIALIZATION
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    loadAlerts();

    renderAlerts();

    updateResultCount(alerts.length);

    alertStatistics();

});

/*=========================================================
    SAVE BEFORE LEAVING
=========================================================*/

window.addEventListener("beforeunload", () => {

    saveAlerts();

});

/*=========================================================
    GLOBAL ACCESS
=========================================================*/

window.renderAlerts = renderAlerts;
window.exportAlerts = exportAlerts;
window.clearAlerts = clearAlerts;
window.refreshAlerts = refreshAlerts;

/*=========================================================
    END OF alerts.js
=========================================================*/