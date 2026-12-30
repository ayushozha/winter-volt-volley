# Volt Volley

Aim a returning comet with a hinged paddle. Each return must hit a different lantern in the New Year sky.

## How to play

Tilt the paddle before each shot. Left and Right send the comet one lane over. Bank shots move two lanes and bounce off the walls. Light the target on every return.

Use the on-screen buttons or their number keys. Undo takes back one decision. Restart resets the current stage. Finish all three stages for the final scene and choose Replay to begin again.

## Credits and AI disclosure

OpenAI Codex generated the game concept, JavaScript model, interface, original SVG drawings, writing and tests for Ayush Ojha. The browser interface uses a shared in-house layout and history controls. The game runs silently without external requests, analytics or third-party game assets.

An original turn-based paddle puzzle. Shots bounce inside five lanes. Number keys 4 and 5 angle the paddle by two lanes.

## Development

Made for [New year’s pong](https://itch.io/jam/new-years-pong). Serve the project folder with `python -m http.server` and open the local address. Run `node --test rules.test.mjs` from this folder. The browser check in `test/flow_volt_volley.py` also covers touch, keyboard, undo, restart and replay.
