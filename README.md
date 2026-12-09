# Auto Reload (Dev)

A tiny Chrome extension that reloads your page automatically when your code changes. Save your file and see the result, with no manual refresh.

## Features

- Reloads only when something actually changes (checks every second)
- Watches the page's HTML and its linked CSS and JavaScript files
- Works on `localhost`, `127.0.0.1` and local files (`file://`)
- One click on the toolbar icon turns it ON or OFF
- Manifest V3, no dependencies, no build step

## Installation

Requires Chrome 116 or newer.

1. Click **Code → Download ZIP** on this page and extract it.
2. Open `chrome://extensions` in Chrome.
3. Turn on **Developer mode**.
4. Click **Load unpacked** and select the folder that contains `manifest.json`.
5. To use it with local files, open the extension's **Details** and turn on **Allow access to file URLs**.
6. Reload your page once. You're ready.

## Limitations

- Images are not watched, and neither are files loaded through `import` or `@import`.
- Only files from the same site as the page are watched.
- Pages whose HTML differs on every request (timestamps, CSRF tokens) will keep reloading. Turn the extension off for those.
- Checking pauses while the tab is hidden and resumes when it is visible.

## Privacy

The extension does not collect or send any data. It only re-reads the files of the local page you are working on.

## Contributing

Bug reports and suggestions are welcome. Please open an issue.
