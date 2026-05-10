// --- FIREBASE CONFIGURATION ---
const firebaseConfig = {
    apiKey: "YOUR_API_KEY", // Replace with your Firebase API Key
    authDomain: "boatnile-9430f.firebaseapp.com",
    databaseURL: "https://boatnile-9430f-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "boatnile-9430f",
    storageBucket: "boatnile-9430f.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID", // Replace with your Sender ID
    appId: "YOUR_APP_ID" // Replace with your App ID
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// --- UI ELEMENT SELECTIONS ---
const sliderLeft = document.getElementById('sliderLeft');
const sliderRight = document.getElementById('sliderRight');
const bubbleLeft = document.getElementById('bubbleLeft');
const bubbleRight = document.getElementById('bubbleRight');
const revBtn = document.getElementById('revBtn');
const switchBtn = document.getElementById('switchBtn');
const relayBtn = document.getElementById('relayBtn');

// Display Elements
const statGps = document.getElementById('stat-gps');
const statMass = document.getElementById('stat-mass');
const connStatus = document.getElementById('conn-status');
const logContainer = document.getElementById('LOG');

// --- STATE MANAGEMENT ---
let controls = {
    drive: 1,
    leftThrottle: 0,
    relay: 0,
    rightThrottle: 0,
    switch: 1
};

// --- REAL-TIME DATABASE LISTENER (READ) ---
db.ref('/').on('value', (snapshot) => {
    const data = snapshot.val();
    if (data) {
        // Update GPS (lat, lon)
        const lat = data.lat || 0;
        const lon = data.lon || 0;
        statGps.innerText = `${lat.toFixed(4)}, ${lon.toFixed(4)}`;

        // Update Mass (weight)
        const weight = data.weight || 0;
        statMass.innerText = `${weight} kg`;

        // Update Connection Status
        connStatus.innerText = "Connected";
        connStatus.style.color = "#22c55e";

        // Sync local object with DB to ensure UI matches reality
        if (data.controls) {
            controls = data.controls;
            updateUIFromState();
        }
    }
}, (error) => {
    connStatus.innerText = "Offline";
    connStatus.style.color = "#ef4444";
    console.error("Firebase Error:", error);
});

// --- DATABASE UPDATE FUNCTION (WRITE) ---
function updateFirebase() {
    db.ref('controls').update(controls);
}

// --- UI UPDATE LOGIC ---
function updateUIFromState() {
    // Update labels
    document.getElementById('rev_mode').innerText = controls.drive === 1 ? "Drive" : "Reverse";
    document.getElementById('switch_mode').innerText = controls.switch === 1 ? "ON" : "OFF";
    document.getElementById('rel_mode').innerText = controls.relay === 1 ? "ON" : "OFF";
    
    // Update visual indicators (assuming CSS classes exist)
    revBtn.classList.toggle('active', controls.drive === 0);
    switchBtn.classList.toggle('active', controls.switch === 1);
    relayBtn.classList.toggle('active', controls.relay === 1);
}

// --- EVENT LISTENERS FOR CONTROLS ---

// Left Throttle
sliderLeft.addEventListener('input', (e) => {
    let val = parseInt(e.target.value);
    bubbleLeft.innerText = val;
    controls.leftThrottle = val;
    updateFirebase();
});

// Right Throttle
sliderRight.addEventListener('input', (e) => {
    let val = parseInt(e.target.value);
    bubbleRight.innerText = val;
    controls.rightThrottle = val;
    updateFirebase();
});

// Direction Toggle (Drive/Reverse)
revBtn.addEventListener('click', () => {
    controls.drive = (controls.drive === 1) ? 0 : 1;
    updateFirebase();
});

// System Switch Toggle
switchBtn.addEventListener('click', () => {
    controls.switch = (controls.switch === 1) ? 0 : 1;
    updateFirebase();
});

// Relay System Toggle
relayBtn.addEventListener('click', () => {
    controls.relay = (controls.relay === 1) ? 0 : 1;
    updateFirebase();
});

// --- CAMERA STREAM LOGIC ---
function initCamera() {
    const ip = document.getElementById('camIp').value;
    const feedContainer = document.getElementById('esp32-feed');

    if (!ip) {
        logContainer.innerText = "Error: Please enter an IP address.";
        return;
    }

    // Standard ESP32-CAM MJPEG stream path
    const streamUrl = `http://${ip}:81/stream`; 
    logContainer.innerText = `Connecting to camera stream...`;

    // Inject the image tag for the MJPEG stream
    feedContainer.innerHTML = `
        <img src="${streamUrl}" 
             style="width: 100%; height: 100%; object-fit: contain; border-radius: 8px;" 
             onerror="handleCamError()" 
             onload="handleCamSuccess()">
    `;
}

function handleCamError() {
    logContainer.innerText = "Camera Connection Failed. Check IP and Network.";
    logContainer.style.color = "#ef4444";
}

function handleCamSuccess() {
    logContainer.innerText = "Camera Live Feed Active.";
    logContainer.style.color = "#22c55e";
}