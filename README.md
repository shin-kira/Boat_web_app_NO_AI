# Boat Control Web App - Pure HTML/CSS/JS Version

A web-based boat control interface that works entirely in the browser without requiring a backend server.

## Features

✓ **No Backend Required** - Runs entirely in the browser (HTML, CSS, JavaScript)  
✓ **Local Camera Support** - Uses browser's camera via WebRTC (getUserMedia API)  
✓ **ESP32 Camera Support** - Connect to remote MJPEG camera streams  
✓ **Real-time Controls** - Motor throttles, direction, relay, system switch  
✓ **WebSocket Ready** - Optional connection to backend server (works standalone too)  
✓ **Live Event Log** - See all control events in real-time  

## Quick Start

### Option 1: Simple File Opening (No Server)
1. Open `index.html` directly in your browser
2. The app will work immediately in standalone mode
3. Camera will request permission to access your device's camera

### Option 2: Local Server (Recommended for Testing)

#### Using Python:
```bash
cd "c:\Users\Nour\Desktop\Boat Project\Boat_control_web_app"
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser

#### Using Node.js:
```bash
npm install -g http-server
http-server
```

#### Using PHP:
```bash
cd "c:\Users\Nour\Desktop\Boat Project\Boat_control_web_app"
php -S localhost:8000
```

## Camera Setup

### Browser Camera
1. Select **"Browser Camera"** from the camera dropdown
2. Click **"CONNECT CAMERA"**
3. Allow browser permissions when prompted
4. Live feed will appear immediately

### ESP32 Camera
1. Select **"ESP32 IP Stream"** from the dropdown
2. Enter your ESP32's IP address (e.g., `192.168.1.8`)
3. Click **"CONNECT CAMERA"**
4. The app will attempt to connect to the MJPEG stream at `http://[ESP32_IP]:81/stream`

**Note:** The ESP32 must be running a web server that streams video via MJPEG on port 81.

## Controls

| Control | Function |
|---------|----------|
| **Left Throttle** | Motor speed (0-100) |
| **Right Throttle** | Motor speed (0-100) |
| **Direction Button** | Switch between Drive/Reverse |
| **Relay System Button** | Toggle relay ON/OFF |
| **System Switch Button** | Master system power switch |

## Data Transmission

### Standalone Mode
All control states are stored locally and displayed in real-time. No data is sent anywhere unless you connect to a server.

### With WebSocket Server
If you have a WebSocket server running on `ws://localhost:8000`:
- All control changes are automatically sent to the server
- Server can send back GPS, battery, mass data to update the dashboard

**Example WebSocket Server Response:**
```json
{
  "gps": "30.0444, 31.2357",
  "mass": "250",
  "battery": "85"
}
```

## Browser Compatibility

| Browser | Camera Support | WebSocket |
|---------|---|---|
| Chrome 51+ | ✓ | ✓ |
| Firefox 55+ | ✓ | ✓ |
| Safari 14.1+ | ✓ | ✓ |
| Edge 79+ | ✓ | ✓ |

## Troubleshooting

### Camera Won't Connect
- **Browser Camera:** Check browser permissions (Settings > Privacy > Camera)
- **ESP32 Camera:** Verify ESP32 is on the network and MJPEG server is running on port 81
- Check network connectivity between device and ESP32
- Try pinging the ESP32 IP address

### No Video Feed Showing
- Make sure camera is actually connected
- Try refreshing the page
- Check browser console for error messages (F12 → Console tab)
- Verify ESP32 URL format: `http://192.168.1.8:81/stream`

### Controls Not Working
- Make sure system switch is ON
- Check event log for any error messages
- If using WebSocket, verify server is running

## File Structure

```
Boat_control_web_app/
├── index.html       # Main HTML interface
├── script.js        # All control logic and camera handling
├── style.css        # Styling and layout
└── README.md        # This file
```

## Future Enhancements

- [ ] Touch-optimized controls for mobile
- [ ] Data persistence (localStorage)
- [ ] Real-time telemetry dashboard
- [ ] Recording capability
- [ ] Multiple camera support

## License

MIT - Feel free to modify and use as needed.

## Support

For issues or questions, check the browser console (F12 → Console) for error messages and the event log in the app for diagnostic information.
