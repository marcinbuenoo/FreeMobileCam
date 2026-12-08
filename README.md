# FreeMobileCam

Use your phone as a webcam in OBS Studio. The phone sends video and audio over
WebRTC to a browser source on your computer.

**Status:** early development. It does not stream to OBS yet.

## Goals for the first version

- One phone to one OBS browser source, over Wi-Fi
- 1080p at 30 fps (720p fallback) with microphone audio
- Front/back camera selection, automatic reconnection, screen kept on

## Development

Requires Node.js 24 or later.

```sh
npm install
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173).
