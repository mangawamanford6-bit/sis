import { createSerwistRoute } from "@serwist/turbopack";
import { randomUUID } from "node:crypto";
import { spawnSync } from "node:child_process";

const gitRevision = spawnSync("git", ["rev-parse", "HEAD"], {
  encoding: "utf-8",
});
const revision =
  gitRevision.status === 0 ? gitRevision.stdout.trim() : randomUUID();

export const {
  dynamic,
  dynamicParams,
  revalidate,
  generateStaticParams,
  GET,
} = createSerwistRoute({
  additionalPrecacheEntries: [{ url: "/~offline", revision }],
  swSrc: "src/sw.ts",
  useNativeEsbuild: true,
});
