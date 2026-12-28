# Dock landing simulator

What stops a drone from landing within 10 cm of a dock mark?

Camera delay. In an 8 m/s wind, 90% of simulated landings hit the mark with 100 ms of delay and 28% with 200 ms. A controller tuned for 100 ms drops from 89% to 47% if the real delay is 120 ms.

![Drone landing on a dock in wind](demo.gif)


## Try it yourself

**Live page:** https://nagpalkrishna5.github.io/drone-dock-landing-sim/

![The full page](page.png)

## Files

- `sim.js`: the model, used by both the page and the experiment
- `experiment.js`: tunes the controller for each delay, then scores 1,000 unseen landings (`node experiment.js`)
- `results.json`: the numbers behind the charts
- `delay_mismatch.js` and `mismatch.json`: what happens when the delay is not the one the controller was tuned for

## Limits

The drone is a point mass with a simple controller. Gusts, drag and camera noise are assumptions, so the percentages will not match a real drone.

By Krishna. Independent work, not affiliated with AlgoFET.
