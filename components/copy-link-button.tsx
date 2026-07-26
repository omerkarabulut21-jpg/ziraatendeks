"use client";
import { useState } from "react";
export function CopyLinkButton() { const [copied, setCopied] = useState(false); return <button type="button" onClick={async () => { await navigator.clipboard.writeText(window.location.href); setCopied(true); setTimeout(() => setCopied(false), 1500); }} className="rounded-xl border border-stone-200 px-3 py-2 text-sm font-semibold hover:bg-stone-50" aria-label="Ürün bağlantısını kopyala">{copied ? "Kopyalandı" : "Bağlantıyı kopyala"}</button>; }
