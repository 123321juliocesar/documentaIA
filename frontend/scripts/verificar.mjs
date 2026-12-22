import { access } from "node:fs/promises";

const files = [
  "src/pages/index.astro",
  "src/layouts/BaseLayout.astro",
  "src/components/Welcome.jsx",
  "src/styles/global.css"
];

let errors = 0;

for (const file of files) {
  try {
    await access(new URL(`../${file}`, import.meta.url));
    console.log(`OK: ${file}`);
  } catch {
    console.error(`FALTA: ${file}`);
    errors++;
  }
}

if (errors) process.exitCode = 1;
