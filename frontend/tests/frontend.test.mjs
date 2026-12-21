import test from "node:test";
import assert from "node:assert/strict";
import { access } from "node:fs/promises";

test("La página principal existe", async () => {
  await assert.doesNotReject(
    access(new URL("../src/pages/index.astro", import.meta.url))
  );
});

test("El componente principal existe", async () => {
  await assert.doesNotReject(
    access(new URL("../src/components/Welcome.jsx", import.meta.url))
  );
});
