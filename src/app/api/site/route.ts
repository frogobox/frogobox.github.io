import { NextResponse } from "next/server";
import { execSync } from "child_process";
import fs from "fs";
import path from "path";
import siteEn from "@/data/site-en.json";
import siteId from "@/data/site-id.json";

const BUNDLED_DATA = { en: siteEn, id: siteId };

const DATA_FILES = {
  en: path.join(process.cwd(), "src/data/site-en.json"),
  id: path.join(process.cwd(), "src/data/site-id.json"),
};
const DEFAULT_FILE = path.join(process.cwd(), "src/data/site.json");

type Lang = keyof typeof DATA_FILES;

const devMode = process.env.NODE_ENV === "development";

function getLang(request: Request): Lang | null {
  const lang = new URL(request.url).searchParams.get("lang") ?? "en";
  return lang === "en" || lang === "id" ? lang : null;
}

function getCurrentBranch(): string {
  if (process.env.VERCEL_GIT_COMMIT_REF) return process.env.VERCEL_GIT_COMMIT_REF;
  try {
    return execSync("git branch --show-current", { encoding: "utf-8" }).trim();
  } catch {
    return "unknown";
  }
}

export async function GET(request: Request) {
  const lang = getLang(request);
  if (!lang) return NextResponse.json({ error: "Unsupported language" }, { status: 400 });

  try {
    // Read from disk in development so a reload shows what was just saved.
    const data = devMode
      ? JSON.parse(fs.readFileSync(/* turbopackIgnore: true */ DATA_FILES[lang], "utf-8"))
      : BUNDLED_DATA[lang];
    return NextResponse.json({ data, branch: getCurrentBranch(), devMode });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Could not read site data" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  // There is no login, so saving must never be possible on a deployed site.
  if (!devMode) {
    return NextResponse.json({ error: "Saving is only available in development" }, { status: 403 });
  }

  const lang = getLang(request);
  if (!lang) return NextResponse.json({ error: "Unsupported language" }, { status: 400 });

  try {
    const { data } = await request.json();
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return NextResponse.json({ error: "No data provided" }, { status: 400 });
    }

    const json = JSON.stringify(data, null, 2) + "\n";
    fs.writeFileSync(DATA_FILES[lang], json, "utf-8");
    if (lang === "en") fs.writeFileSync(DEFAULT_FILE, json, "utf-8");

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
