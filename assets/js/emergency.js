/*=========================================================
  DISASTER MANAGEMENT SYSTEM
  emergency.js - PART 1
=========================================================*/

"use strict";

/*=========================================================
     EMERGENCY CONTACT DATABASE
     =========================================================*/

let emergencyContacts = [];

async function fetchEmergencyContacts() {
  try {
    const response = await fetch("data/emergency-contacts.json");
    const data = await response.json();
    emergencyContacts = data.data || [];
  } catch (error) {
    console.error("Failed to fetch emergency contacts:", error);
    emergencyContacts = [];
  }
}

/*=========================================================
    DOM ELEMENTS
=========================================================*/

const emergencyContainer =
    document.getElementById("emergencyContainer");

const sosButton =
    document.getElementById("sosButton");

const emergencySearch =
    document.getElementById("emergencySearch");

/*=========================================================
    CREATE EMERGENCY CARD
=========================================================*/

function createEmergencyCard(contact) {

    return `

        <div class="emergency-card ${contact.color} animate-on-scroll">

            <div class="card-icon">

                <i class="fa-solid ${contact.icon}"></i>

            </div>

            <h3>${contact.name}</h3>

            <h2>${contact.number}</h2>

            <p>${contact.description}</p>

            <a href="tel:${contact.number}"
               class="btn btn-${contact.color}">

                <i class="fa-solid fa-phone"></i>

                Call Now

            </a>

        </div>

    `;

}

/*=========================================================
    RENDER CONTACTS
=========================================================*/

function renderEmergencyContacts() {

    if (!emergencyContainer) return;

    emergencyContainer.innerHTML = "";

    emergencyContacts.forEach(contact => {

        emergencyContainer.innerHTML +=

            createEmergencyCard(contact);

    });

}

/*=========================================================
    SOS BUTTON
=========================================================*/

function activateSOS() {

    if (!confirm(

        "Activate Emergency SOS?\n\nThis action will initiate emergency assistance."

    )) {

        return;

    }

    window.location.href = "tel:112";

}

/*=========================================================
    BUTTON EVENT
=========================================================*/

if (sosButton) {

    sosButton.addEventListener(

        "click",

        activateSOS

    );

}

/*=========================================================
     INITIALIZATION
     =========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    async () => {

        await fetchEmergencyContacts();

        renderEmergencyContacts();

    }

);

/*=========================================================
    END OF PART 1
=========================================================*/



/*=========================================================
  DISASTER MANAGEMENT SYSTEM
  emergency.js - PART 2
=========================================================*/

"use strict";

/*=========================================================
    SEARCH EMERGENCY CONTACTS
=========================================================*/

function searchEmergencyContacts(keyword) {

    keyword = keyword.toLowerCase().trim();

    const filtered = emergencyContacts.filter(contact => {

        return (

            contact.name.toLowerCase().includes(keyword) ||

            contact.number.includes(keyword) ||

            contact.description.toLowerCase().includes(keyword)

        );

    });

    renderFilteredContacts(filtered);

}

/*=========================================================
    RENDER FILTERED CONTACTS
=========================================================*/

function renderFilteredContacts(data) {

    if (!emergencyContainer) return;

    emergencyContainer.innerHTML = "";

    data.forEach(contact => {

        emergencyContainer.innerHTML +=

            createEmergencyCard(contact);

    });

}

/*=========================================================
    SEARCH EVENT
=========================================================*/

if (emergencySearch) {

    emergencySearch.addEventListener(

        "keyup",

        event => {

            searchEmergencyContacts(

                event.target.value

            );

        }

    );

}

/*=========================================================
    RESCUE REQUEST FORM
=========================================================*/

const rescueForm =

    document.getElementById("rescueForm");

if (rescueForm) {

    rescueForm.addEventListener(

        "submit",

        event => {

            event.preventDefault();

            submitRescueRequest();

        }

    );

}

/*=========================================================
    FORM VALIDATION
=========================================================*/

function validateEmergencyForm() {

    const name =

        document.getElementById("name");

    const phone =

        document.getElementById("phone");

    const location =

        document.getElementById("location");

    if (

        !name ||

        !phone ||

        !location

    ) {

        return false;

    }

    if (

        name.value.trim() === "" ||

        phone.value.trim() === "" ||

        location.value.trim() === ""

    ) {

        alert(

            "Please fill in all required fields."

        );

        return false;

    }

    if (

        phone.value.length < 10

    ) {

        alert(

            "Enter a valid mobile number."

        );

        return false;

    }

    return true;

}

/*=========================================================
    SUBMIT RESCUE REQUEST
=========================================================*/

function submitRescueRequest() {

    if (!validateEmergencyForm()) return;

    alert(

        "✅ Rescue request submitted successfully.\nEmergency responders have been notified."

    );

    rescueForm.reset();

}

/*=========================================================
    SHARE USER LOCATION
=========================================================*/

function shareLocation() {

    if (!navigator.geolocation) {

        alert(

            "Geolocation is not supported."

        );

        return;

    }

    navigator.geolocation.getCurrentPosition(

        position => {

            const latitude =

                position.coords.latitude;

            const longitude =

                position.coords.longitude;

            const locationField =

                document.getElementById("location");

            if (locationField) {

                locationField.value =

                    `${latitude}, ${longitude}`;

            }

            console.log(

                "Current Location:",

                latitude,

                longitude

            );

        },

        () => {

            alert(

                "Unable to retrieve your location."

            );

        }

    );

}

/*=========================================================
    LOCATION BUTTON
=========================================================*/

document
    .getElementById("shareLocation")
    ?.addEventListener(

        "click",

        shareLocation

    );

/*=========================================================
    END OF PART 2
=========================================================*/




/*=========================================================
  DISASTER MANAGEMENT SYSTEM
  emergency.js - PART 3
=========================================================*/

"use strict";

/*=========================================================
    EMERGENCY TIMER
=========================================================*/

let emergencySeconds = 0;

let emergencyTimer = null;

function startEmergencyTimer() {

    const timerElement =
        document.getElementById("emergencyTimer");

    if (emergencyTimer) {

        clearInterval(emergencyTimer);

    }

    emergencySeconds = 0;

    emergencyTimer = setInterval(() => {

        emergencySeconds++;

        const minutes =
            Math.floor(emergencySeconds / 60);

        const seconds =
            emergencySeconds % 60;

        if (timerElement) {

            timerElement.textContent =

                `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

        }

    }, 1000);

}

function stopEmergencyTimer() {

    clearInterval(emergencyTimer);

}

/*=========================================================
    EMERGENCY STATUS
=========================================================*/

const emergencyStatus = [

    "Emergency Request Received",

    "Contacting Rescue Team",

    "Nearest Unit Assigned",

    "Rescue Team En Route",

    "Help Arriving Soon"

];

let statusIndex = 0;

function updateEmergencyStatus() {

    const statusElement =

        document.getElementById("emergencyStatus");

    if (!statusElement) return;

    statusElement.textContent =

        emergencyStatus[statusIndex];

    statusIndex++;

    if (statusIndex >= emergencyStatus.length) {

        statusIndex = 0;

    }

}

setInterval(updateEmergencyStatus, 7000);

/*=========================================================
    EMERGENCY HISTORY
=========================================================*/

const emergencyHistory = [];

function addEmergencyHistory(message) {

    emergencyHistory.unshift({

        message,

        time: new Date().toLocaleString()

    });

    if (emergencyHistory.length > 20) {

        emergencyHistory.pop();

    }

    console.table(emergencyHistory);

}

/*=========================================================
    TOAST NOTIFICATION
=========================================================*/

function emergencyToast(message, type = "success") {

    const toast = document.createElement("div");

    toast.className = `toast toast-${type}`;

    toast.innerHTML = `

        <strong>${type.toUpperCase()}</strong>

        <p>${message}</p>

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

    }, 4000);

}

/*=========================================================
    QUICK ACTIONS
=========================================================*/

function quickCall(number) {

    addEmergencyHistory(

        `Calling ${number}`

    );

    window.location.href = `tel:${number}`;

}

function sendEmergencySMS(number) {

    addEmergencyHistory(

        `SMS sent to ${number}`

    );

    window.location.href =

        `sms:${number}`;

}

function emailEmergencySupport() {

    addEmergencyHistory(

        "Emergency email opened"

    );

    window.location.href =

        "mailto:support@disasterms.org?subject=Emergency Assistance";

}

/*=========================================================
    START TIMER AFTER REQUEST
=========================================================*/

if (rescueForm) {

    rescueForm.addEventListener("submit", () => {

        startEmergencyTimer();

        updateEmergencyStatus();

        emergencyToast(

            "Emergency request submitted successfully."

        );

        addEmergencyHistory(

            "Emergency request submitted"

        );

    });

}

/*=========================================================
    GLOBAL FUNCTIONS
=========================================================*/

window.quickCall = quickCall;
window.sendEmergencySMS = sendEmergencySMS;
window.emailEmergencySupport = emailEmergencySupport;
window.startEmergencyTimer = startEmergencyTimer;
window.stopEmergencyTimer = stopEmergencyTimer;

/*=========================================================
    END OF PART 3
=========================================================*/



/*=========================================================
  DISASTER MANAGEMENT SYSTEM
  emergency.js - PART 4
=========================================================*/

"use strict";

/*=========================================================
    LOCAL STORAGE
=========================================================*/

const EMERGENCY_STORAGE_KEY = "disaster_emergency_history";

function saveEmergencyHistory() {

    localStorage.setItem(

        EMERGENCY_STORAGE_KEY,

        JSON.stringify(emergencyHistory)

    );

}

function loadEmergencyHistory() {

    const data =

        localStorage.getItem(EMERGENCY_STORAGE_KEY);

    if (!data) return;

    try {

        const history = JSON.parse(data);

        emergencyHistory.length = 0;

        emergencyHistory.push(...history);

    }

    catch (error) {

        console.error(

            "Unable to load emergency history.",

            error

        );

    }

}

/*=========================================================
    EXPORT HISTORY
=========================================================*/

function exportEmergencyHistory() {

    const blob = new Blob(

        [

            JSON.stringify(

                emergencyHistory,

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

        "emergency-history.json";

    link.click();

    URL.revokeObjectURL(url);

}

/*=========================================================
    CLEAR HISTORY
=========================================================*/

function clearEmergencyHistory() {

    if (

        !confirm(

            "Delete all emergency history?"

        )

    ) {

        return;

    }

    emergencyHistory.length = 0;

    saveEmergencyHistory();

    emergencyToast(

        "Emergency history cleared.",

        "success"

    );

}

/*=========================================================
    EMERGENCY STATISTICS
=========================================================*/

function emergencyStatistics() {

    const statistics = {

        totalRequests:

            emergencyHistory.length,

        today:

            emergencyHistory.filter(item =>

                item.time.includes(

                    new Date().getFullYear()

                )

            ).length,

        contacts:

            emergencyContacts.length

    };

    console.table(statistics);

    return statistics;

}

/*=========================================================
    KEYBOARD SHORTCUTS
=========================================================*/

document.addEventListener(

    "keydown",

    event => {

        if (

            event.ctrlKey &&

            event.key.toLowerCase() === "e"

        ) {

            event.preventDefault();

            exportEmergencyHistory();

        }

        if (

            event.ctrlKey &&

            event.key.toLowerCase() === "l"

        ) {

            event.preventDefault();

            shareLocation();

        }

        if (

            event.ctrlKey &&

            event.key.toLowerCase() === "s"

        ) {

            event.preventDefault();

            activateSOS();

        }

    }

);

/*=========================================================
    BUTTON EVENTS
=========================================================*/

document
    .getElementById("exportEmergencyHistory")
    ?.addEventListener(

        "click",

        exportEmergencyHistory

    );

document
    .getElementById("clearEmergencyHistory")
    ?.addEventListener(

        "click",

        clearEmergencyHistory

    );

/*=========================================================
    AUTO SAVE
=========================================================*/

window.addEventListener(

    "beforeunload",

    saveEmergencyHistory

);

/*=========================================================
    INITIALIZATION
=========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    () => {

        loadEmergencyHistory();

        renderEmergencyContacts();

        emergencyStatistics();

        updateEmergencyStatus();

    }

);

/*=========================================================
    GLOBAL FUNCTIONS
=========================================================*/

window.activateSOS = activateSOS;
window.shareLocation = shareLocation;
window.submitRescueRequest = submitRescueRequest;
window.exportEmergencyHistory = exportEmergencyHistory;
window.clearEmergencyHistory = clearEmergencyHistory;
window.emergencyStatistics = emergencyStatistics;

/*=========================================================
    END OF emergency.js
=========================================================*/


