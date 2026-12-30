# Volt Volley

Aim a returning comet with a hinged paddle. Each return must hit a different lantern in the New Year sky.

[Open Volt Volley](https://winterlabs.srv1165436.hstgr.cloud/volt-volley/) · [Watch the 18-second film](https://winterlabs.srv1165436.hstgr.cloud/volt-volley/watch.html) · [Read the project notes](projects/volt-volley/README.md)

[![Volt Volley film poster](projects/volt-volley/poster.jpg)](https://winterlabs.srv1165436.hstgr.cloud/volt-volley/watch.html)

Built for [New year’s pong](https://itch.io/jam/new-years-pong). OpenAI Codex developed the project and tests at Ayush Ojha’s request. See the [full credits and limitations](projects/volt-volley/README.md) for the methods, data and tools used.

## Run locally

Use Node.js 22 or newer and Python 3.12 from the repository root. The browser build uses Node's built-in modules.

```sh
npm test
npm run build
npm start
```

Open [the local app](http://127.0.0.1:8090/volt-volley/). The server binds to loopback. The film streams from Winter Labs.

## Browser checks

In a Python virtual environment, run these commands after the build. The test starts its own server for desktop and mobile checks.

```sh
python -m pip install -r test/requirements.txt
python -m playwright install chromium
python test/flows.py volt-volley
```

To test the hosted app and film playback, run `python test/flows.py volt-volley --url https://winterlabs.srv1165436.hstgr.cloud --video`.

## Source and film

The [application source](projects/volt-volley/) matches the [deployed project snapshot](https://github.com/ayushozha/winter-labs-2026/tree/5d3616e57bce4971c62e578f319882a668e2f0c1/projects/volt-volley/) byte for byte. The per-project build and test runner are adapted for this repository.

The [Motion Studio composition](https://github.com/ayushozha/winter-labs-2026/tree/5d3616e57bce4971c62e578f319882a668e2f0c1/motion/volt-volley) includes the creative brief and render checks. [Download the MP4](https://winterlabs.srv1165436.hstgr.cloud/films/volt-volley.mp4). The film’s SHA-256 digest is `d562f5195f1bc97496b74b4d254f79bd10955401f153a9a06709ba497dd870c3`.
