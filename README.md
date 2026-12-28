# Dock landing simulator

What stops a drone from landing within 10 cm of a dock mark?

Camera delay. In an 8 m/s wind, 90% of simulated landings hit the mark with 100 ms of delay and 28% with 200 ms.

![Drone landing on a dock in wind](demo.gif)


## Try it yourself

Download the repo (Code, then Download ZIP) and open `index.html`. Nothing to install.

![The full page](page.png)

## Files

- `sim.js`: the model, used by both the page and the experiment
- `experiment.js`: tunes the controller for each delay, then scores 1,000 unseen landings (`node experiment.js`)
- `results.json`: the numbers behind the charts

## Limits

The drone is a point mass with a simple controller. Gusts, drag and camera noise are assumptions, so the percentages will not match a real drone.

By Krishna Nagpal. Independent work, not affiliated with AlgoFET.
