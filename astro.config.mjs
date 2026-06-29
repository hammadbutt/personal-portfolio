// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Keep authored whitespace around inline elements (e.g. <span class="kw">)
  // so keywords split across a line break don't lose their leading space.
  compressHTML: false,
});
