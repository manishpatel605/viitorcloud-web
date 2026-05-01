import "server-only";

import { readdir } from "fs/promises";

const getPageSlugs = async (path) => {
  const entries = await readdir(path, { withFileTypes: true });
  const dirs = entries.map((entry) => entry.name.replace(".json", ""));
  return dirs.map((dir) => ({ slug: dir }));
};

export default getPageSlugs;
