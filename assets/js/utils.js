/*=========================================================
  DISASTER MANAGEMENT SYSTEM
  utils.js - PART 1
=========================================================*/

"use strict";

/*=========================================================
    DOM HELPERS
=========================================================*/

window.$ = function (selector) {
    return document.querySelector(selector);
};

window.$$ = function (selector) {
    return document.querySelectorAll(selector);
};

const createElement = (tag, className = "") => {

    const element = document.createElement(tag);

    if (className) {

        element.className = className;

    }

    return element;

};

/*=========================================================
    RANDOM UTILITIES
=========================================================*/

function randomNumber(min, max) {

    return Math.floor(

        Math.random() * (max - min + 1)

    ) + min;

}

function randomID(length = 8) {

    return Math.random()

        .toString(36)

        .substring(2, 2 + length)

        .toUpperCase();

}

/*=========================================================
    DATE & TIME
=========================================================*/

function currentDate() {

    return new Date().toLocaleDateString();

}

function currentTime() {

    return new Date().toLocaleTimeString([], {

        hour: "2-digit",

        minute: "2-digit",

        second: "2-digit"

    });

}

function currentDateTime() {

    return `${currentDate()} ${currentTime()}`;

}

/*=========================================================
    DELAY
=========================================================*/

function delay(milliseconds) {

    return new Promise(resolve =>

        setTimeout(resolve, milliseconds)

    );

}

/*=========================================================
    DEBOUNCE
=========================================================*/

function debounce(callback, delayTime = 300) {

    let timeout;

    return (...args) => {

        clearTimeout(timeout);

        timeout = setTimeout(() => {

            callback(...args);

        }, delayTime);

    };

}

/*=========================================================
    THROTTLE
=========================================================*/

function throttle(callback, limit = 300) {

    let waiting = false;

    return (...args) => {

        if (waiting) return;

        callback(...args);

        waiting = true;

        setTimeout(() => {

            waiting = false;

        }, limit);

    };

}

/*=========================================================
    CLAMP VALUE
=========================================================*/

function clamp(value, min, max) {

    return Math.min(

        Math.max(value, min),

        max

    );

}

/*=========================================================
    COPY TO CLIPBOARD
=========================================================*/

async function copyToClipboard(text) {

    try {

        await navigator.clipboard.writeText(text);

        return true;

    }

    catch {

        return false;

    }

}

/*=========================================================
    END OF PART 1
=========================================================*/



/*=========================================================
  DISASTER MANAGEMENT SYSTEM
  utils.js - PART 2
=========================================================*/

"use strict";

/*=========================================================
    EMAIL VALIDATION
=========================================================*/

function isValidEmail(email) {

    const pattern =

        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return pattern.test(email);

}

/*=========================================================
    PHONE VALIDATION
=========================================================*/

function isValidPhone(phone) {

    const pattern =

        /^[6-9]\d{9}$/;

    return pattern.test(phone);

}

/*=========================================================
    PASSWORD VALIDATION
=========================================================*/

function isStrongPassword(password) {

    const pattern =

        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&]).{8,}$/;

    return pattern.test(password);

}

/*=========================================================
    EMPTY STRING CHECK
=========================================================*/

function isEmpty(value) {

    return value === null ||

           value === undefined ||

           value.toString().trim() === "";

}

/*=========================================================
    STRING UTILITIES
=========================================================*/

function capitalize(text) {

    if (!text) return "";

    return text.charAt(0).toUpperCase() +

           text.slice(1).toLowerCase();

}

function titleCase(text) {

    return text

        .split(" ")

        .map(capitalize)

        .join(" ");

}

function truncate(text, length = 50) {

    if (text.length <= length)

        return text;

    return text.substring(0, length) + "...";

}

/*=========================================================
    NUMBER FORMATTERS
=========================================================*/

function formatNumber(number) {

    return Number(number).toLocaleString();

}

function formatCurrency(

    amount,

    currency = "INR"

) {

    return new Intl.NumberFormat(

        "en-IN",

        {

            style: "currency",

            currency

        }

    ).format(amount);

}

function percentage(value, total) {

    if (total === 0) return 0;

    return ((value / total) * 100)

        .toFixed(2);

}

/*=========================================================
    DATE FORMAT
=========================================================*/

function formatDate(date) {

    return new Date(date)

        .toLocaleDateString(

            "en-IN",

            {

                day: "2-digit",

                month: "long",

                year: "numeric"

            }

        );

}

/*=========================================================
    URL HELPERS
=========================================================*/

function getQueryParameter(key) {

    const params =

        new URLSearchParams(

            window.location.search

        );

    return params.get(key);

}

function redirect(url) {

    window.location.href = url;

}

function openNewTab(url) {

    window.open(

        url,

        "_blank"

    );

}

/*=========================================================
    FILE SIZE FORMAT
=========================================================*/

function formatFileSize(bytes) {

    if (bytes < 1024)

        return bytes + " B";

    if (bytes < 1048576)

        return (bytes / 1024).toFixed(2) + " KB";

    if (bytes < 1073741824)

        return (bytes / 1048576).toFixed(2) + " MB";

    return (bytes / 1073741824).toFixed(2) + " GB";

}

/*=========================================================
    END OF PART 2
=========================================================*/



/*=========================================================
  DISASTER MANAGEMENT SYSTEM
  utils.js - PART 3
=========================================================*/

"use strict";

/*=========================================================
    LOCAL STORAGE UTILITIES
=========================================================*/

function saveToStorage(key, value) {

    try {

        localStorage.setItem(

            key,

            JSON.stringify(value)

        );

        return true;

    }

    catch (error) {

        console.error(

            "Storage Save Error:",

            error

        );

        return false;

    }

}

function getFromStorage(key) {

    try {

        const value =

            localStorage.getItem(key);

        return value ?

            JSON.parse(value) : null;

    }

    catch (error) {

        console.error(

            "Storage Read Error:",

            error

        );

        return null;

    }

}

function removeFromStorage(key) {

    localStorage.removeItem(key);

}

function clearStorage() {

    localStorage.clear();

}

/*=========================================================
    SESSION STORAGE
=========================================================*/

function saveSession(key, value) {

    sessionStorage.setItem(

        key,

        JSON.stringify(value)

    );

}

function getSession(key) {

    const value =

        sessionStorage.getItem(key);

    return value ?

        JSON.parse(value) : null;

}

function removeSession(key) {

    sessionStorage.removeItem(key);

}

/*=========================================================
    TOAST NOTIFICATION
=========================================================*/

function showToast(

    message,

    type = "success",

    duration = 3000

) {

    const toast =

        document.createElement("div");

    toast.className =

        `toast toast-${type}`;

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

        }, 300);

    }, duration);

}

/*=========================================================
    LOADING SPINNER
=========================================================*/

function showLoader() {

    document

        .getElementById("loader")

        ?.classList.add("show");

}

function hideLoader() {

    document

        .getElementById("loader")

        ?.classList.remove("show");

}

/*=========================================================
    PERFORMANCE TIMER
=========================================================*/

function startTimer(label = "Timer") {

    console.time(label);

}

function endTimer(label = "Timer") {

    console.timeEnd(label);

}

/*=========================================================
    NETWORK STATUS
=========================================================*/

function updateNetworkStatus() {

    const status = navigator.onLine

        ? "Online"

        : "Offline";

    console.log(

        `Network Status: ${status}`

    );

    showToast(

        `You are ${status}`,

        navigator.onLine

            ? "success"

            : "warning",

        2000

    );

}

window.addEventListener(

    "online",

    updateNetworkStatus

);

window.addEventListener(

    "offline",

    updateNetworkStatus

);

/*=========================================================
    PAGE VISIBILITY
=========================================================*/

document.addEventListener(

    "visibilitychange",

    () => {

        console.log(

            document.hidden

                ? "Page Hidden"

                : "Page Visible"

        );

    }

);

/*=========================================================
    END OF PART 3
=========================================================*/


/*=========================================================
  DISASTER MANAGEMENT SYSTEM
  utils.js - PART 4
=========================================================*/

"use strict";

/*=========================================================
    DOWNLOAD FILE
=========================================================*/

function downloadFile(

    filename,

    content,

    type = "text/plain"

) {

    const blob = new Blob(

        [content],

        {

            type

        }

    );

    const url =

        URL.createObjectURL(blob);

    const link =

        document.createElement("a");

    link.href = url;

    link.download = filename;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);

}

/*=========================================================
    UUID GENERATOR
=========================================================*/

function generateUUID() {

    if (window.crypto?.randomUUID) {

        return crypto.randomUUID();

    }

    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx"

        .replace(/[xy]/g, character => {

            const random =

                Math.random() * 16 | 0;

            const value =

                character === "x"

                    ? random

                    : (random & 0x3 | 0x8);

            return value.toString(16);

        });

}

/*=========================================================
    DEVICE DETECTION
=========================================================*/

function getDeviceType() {

    const userAgent = navigator.userAgent;

    if (/Android/i.test(userAgent)) {

        return "Android";

    }

    if (/iPhone|iPad|iPod/i.test(userAgent)) {

        return "iOS";

    }

    if (/Windows/i.test(userAgent)) {

        return "Windows";

    }

    if (/Macintosh|Mac OS/i.test(userAgent)) {

        return "macOS";

    }

    if (/Linux/i.test(userAgent)) {

        return "Linux";

    }

    return "Unknown";

}

/*=========================================================
    BROWSER DETECTION
=========================================================*/

function getBrowser() {

    const ua = navigator.userAgent;

    if (ua.includes("Edg")) return "Microsoft Edge";
    if (ua.includes("Chrome")) return "Google Chrome";
    if (ua.includes("Firefox")) return "Mozilla Firefox";
    if (ua.includes("Safari") && !ua.includes("Chrome")) return "Safari";
    if (ua.includes("Opera") || ua.includes("OPR")) return "Opera";

    return "Unknown Browser";

}

/*=========================================================
    SYSTEM INFORMATION
=========================================================*/

function getSystemInfo() {

    return {

        browser: getBrowser(),

        device: getDeviceType(),

        language: navigator.language,

        online: navigator.onLine,

        platform: navigator.platform,

        screen: `${screen.width} × ${screen.height}`

    };

}

/*=========================================================
    LOG SYSTEM INFO
=========================================================*/

function printSystemInfo() {

    console.table(

        getSystemInfo()

    );

}

/*=========================================================
    INITIALIZATION
=========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    () => {

        printSystemInfo();

    }

);

/*=========================================================
    GLOBAL EXPORTS
=========================================================*/

window.randomNumber = randomNumber;
window.randomID = randomID;
window.generateUUID = generateUUID;

window.currentDate = currentDate;
window.currentTime = currentTime;
window.currentDateTime = currentDateTime;

window.showToast = showToast;
window.showLoader = showLoader;
window.hideLoader = hideLoader;

window.saveToStorage = saveToStorage;
window.getFromStorage = getFromStorage;
window.removeFromStorage = removeFromStorage;
window.clearStorage = clearStorage;

window.downloadFile = downloadFile;

window.getBrowser = getBrowser;
window.getDeviceType = getDeviceType;
window.getSystemInfo = getSystemInfo;

/*=========================================================
    END OF utils.js
=========================================================*/