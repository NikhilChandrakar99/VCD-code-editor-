# XYZ Dashboard (Vite + React + Tailwind + MUI Icons)

## What this project includes
- Vite + React app (ready to run)
- Tailwind CSS for styling (with some custom component classes)
- Material UI icons for table and UI icons
- A simple code editor (textarea), Clear / Add Code / Scan buttons
- When *Scan* is clicked: a small loading animation (2.5s) then a modal
  opens in the center showing a table with the requested static row.

## Installation (step-by-step)

1. Make sure you have Node.js (v18+) and npm installed.
2. Unzip the provided `xyz-dashboard.zip` file.
3. Open a terminal and `cd` into the project folder:
   ```bash
   cd xyz-dashboard
   ```
4. Install dependencies:
   ```bash
   npm install
   ```
5. Start the dev server:
   ```bash
   npm run dev
   ```
   Open the URL printed in the terminal (usually `http://localhost:5173`).

## Notes
- If you face any issues with Tailwind, try removing `node_modules` and `package-lock.json` and reinstalling.
- The scan result is static (as requested). You can later connect the scan button
  to any backend that returns real results and update the `staticResults` data.
