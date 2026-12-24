import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "path";
const textEnc: BufferEncoding = "utf-8";

const root = resolve(dirname(import.meta.filename), "../../");

export function pathroot(path: string): string {
  return resolve(root, path);
}

export function readTxtFile(path: string): string {
  return readFileSync(path, textEnc);
}

export function writeTxtFile(
  path: string,
  content: string,
): void {
  writeFileSync(path, content, textEnc);
}

export const HTMLPath = resolve(root, "./content/.html");
export function HTMLget(): string {
  return readTxtFile(HTMLPath);
}

export const CSSPath = resolve(root, "./content/.css");
export function CSSget(): string {
  return readTxtFile(resolve(root, "./content/.css"));
}

// git specific

import type { SimpleGit } from "simple-git";

export async function ghSlug(git: SimpleGit): Promise<string> {
  const
    remotes = await git.getRemotes(true)
  , origin = remotes.find(remote => remote.name === "origin") || remotes[0]
  ;

  // TODO: consider other platforms
  return origin
    .refs
    .push
    .match(/github\.com[/:]([^/]+\/[^/]+)/)![1]
    .replace(/\.git\/?$/, "")
  ;
}
