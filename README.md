# Rope Coil Estimator

Estimate rope length and winding layers on a cylindrical spool.

![Sample run from Rope Coil Estimator](docs/demo.webp)

## Run

Install Node.js 22 or newer. Run these commands from the repository root.

```sh
node app.mjs sample.json
```

Replace `sample.json` with a JSON file following the same structure. The app prints a JSON report to standard output.

All dimensions are in millimeters. The estimate assumes tightly packed complete circular wraps and excludes lead lengths.

## Verify

Run `python check.py` with Python 3.11 or newer after the build step when applicable. The check verifies the bundled scenario and confirms that an invalid input returns an error.

## Report field `turnsPerLayer`

Reports the complete wraps that fit across the spool width per layer. Input files can use UTF-8 with or without a byte order mark.
