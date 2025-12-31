# AutoScroll Chrome Extension

A lightweight Chrome Extension that automatically scrolls any webpage up and down in a continuous bounce motion to keep it active.

## Key Features
* **Smooth Bounce:** Automatically reverses direction when it hits the top or bottom of a page.
* **Smart Pausing:** Includes a customizable "wait time" at the header and footer before it moves again.
* **Instant Stop:** A dedicated toggle to kill movement immediately when you want to take back control.
* **Universal Support:** Designed to work on standard document scrolls and most modern web layouts.

## How to Install
1.  **Download/Clone** this folder to your computer.
2.  Open Google Chrome and navigate to `chrome://extensions/`.
3.  Turn on **"Developer mode"** in the top-right corner.
4.  Click **"Load unpacked"** and select the folder containing these files.
5.  (Optional) Click the puzzle piece icon in your toolbar and **pin** the extension for easy access.

## How to Use
1.  Navigate to any website you want to scroll.
2.  **Refresh the page** (if you just installed the extension).
3.  **Click the extension icon** once to start the auto-scroll.
4.  **Click the icon again** to stop it instantly.

## Customization
You can easily adjust the behavior by opening `index.js` and changing these values at the top of the script:

| Variable | Description | Recommended Value |
| :--- | :--- | :--- |
| `scrollStep` | How many pixels to move per "tick" | `2` (Smooth) to `5` (Fast) |
| `intervalTime` | Time between movements in ms | `10` to `20` |
| `pauseTime` | How long to wait at the top/bottom | `2000` (2 seconds) |

---

*Enjoy hands-free scrolling!*