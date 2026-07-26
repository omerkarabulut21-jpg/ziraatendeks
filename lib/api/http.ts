import { NextResponse } from "next/server";

export function apiError(status: number, message: string, code: string) {
  return NextResponse.json({ error: { code, message } }, { status, headers: { "Cache-Control": "no-store" } });
}

export function isValidSlug(value: string) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) && value.length <= 120;
}

export const publicCache = "public, s-maxage=300, stale-while-revalidate=600";
