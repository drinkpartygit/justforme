import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";

export const dynamic = "force-static";

const SUPPORTED_IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".avif", ".svg", ".gif"];
const BASE_FOLDER = path.join(process.cwd(), "public", "assets", "month-backgrounds");

function isValidMonthKey(monthKey: string): boolean {
  return /^[0-9]{4}-[0-9]{2}$/.test(monthKey);
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const monthKey = url.searchParams.get("monthKey");

  if (!monthKey || !isValidMonthKey(monthKey)) {
    return NextResponse.json({ error: "Invalid or missing monthKey." }, { status: 400 });
  }

  const folderPath = path.join(BASE_FOLDER, monthKey);

  if (!fs.existsSync(folderPath) || !fs.statSync(folderPath).isDirectory()) {
    return NextResponse.json([], { status: 200 });
  }

  const files = fs.readdirSync(folderPath);
  const imageFiles = files.filter((file) => {
    const extension = path.extname(file).toLowerCase();
    return SUPPORTED_IMAGE_EXTENSIONS.includes(extension);
  });

  const urls = imageFiles.map((file) => `/assets/month-backgrounds/${monthKey}/${encodeURIComponent(file)}`);
  return NextResponse.json(urls);
}
