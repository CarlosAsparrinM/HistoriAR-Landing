"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

type Language = "es" | "en";
const ORIGINAL_TEXT = new WeakMap<Text, string>();
const TRANSLATION_CACHE = new Map<string, string>();
const CACHE_STORAGE_KEY = "historiar-i18n-en-cache-v1";
const LANGUAGE_STORAGE_KEY = "historiar-language";
const LANGUAGE_EVENT = "historiar-language-change";

function loadSessionCache() {
  if (typeof window === "undefined") return;
  try {
    const raw = window.sessionStorage.getItem(CACHE_STORAGE_KEY);
    if (!raw) return;
    const entries = JSON.parse(raw) as Record<string, string>;
    for (const [k, v] of Object.entries(entries)) {
      TRANSLATION_CACHE.set(k, v);
    }
  } catch {
    // Ignore storage errors (private browsing or quota)
  }
}

function saveSessionCache() {
  if (typeof window === "undefined") return;
  try {
    const obj: Record<string, string> = {};
    TRANSLATION_CACHE.forEach((v, k) => {
      obj[k] = v;
    });
    window.sessionStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify(obj));
  } catch {
    // Ignore storage errors
  }
}

function browserLanguage(): Language {
  return navigator.languages.some((language) => language.toLowerCase().startsWith("en")) ? "en" : "es";
}

function getClientLanguage(): Language {
  const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
  return saved === "en" || saved === "es" ? saved : browserLanguage();
}

function subscribeLanguage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LANGUAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LANGUAGE_EVENT, callback);
  };
}

function getServerLanguage(): Language {
  return "es";
}

async function translateText(text: string): Promise<string> {
  const cached = TRANSLATION_CACHE.get(text);
  if (cached) return cached;

  const response = await fetch(
    `https://translate.googleapis.com/translate_a/single?client=gtx&sl=es&tl=en&dt=t&q=${encodeURIComponent(text)}`,
    { signal: AbortSignal.timeout(5000) }
  );
  if (!response.ok) throw new Error(`Translation request failed (${response.status})`);
  const data = (await response.json()) as Array<Array<[string]>>;
  const translated = data[0].map(([segment]) => segment).join("");
  TRANSLATION_CACHE.set(text, translated);
  return translated;
}

async function translateDocument(language: Language) {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    const text = node.nodeValue?.trim() ?? "";
    if (
      text &&
      !node.parentElement?.closest("script, style, [aria-label='Language selector']")
    ) {
      nodes.push(node);
    }
  }

  if (language === "es") {
    nodes.forEach((node) => {
      const original = ORIGINAL_TEXT.get(node);
      if (original) node.nodeValue = original;
    });
    return;
  }

  loadSessionCache();
  let consecutiveFailures = 0;
  const queue = [...nodes];

  await Promise.all(
    Array.from({ length: 4 }, async () => {
      let node = queue.shift();
      while (node && consecutiveFailures < 3) {
        const original = ORIGINAL_TEXT.get(node) ?? node.nodeValue ?? "";
        ORIGINAL_TEXT.set(node, original);
        const text = original.trim();
        if (text && !/^(ES|EN|HistoriAR|GitHub|[\d.]+)$/.test(text)) {
          try {
            const leading = original.match(/^\s*/)?.[0] ?? "";
            const trailing = original.match(/\s*$/)?.[0] ?? "";
            const translated = await translateText(text);
            consecutiveFailures = 0;
            node.nodeValue = `${leading}${translated}${trailing}`;
          } catch {
            consecutiveFailures += 1;
          }
        }
        node = queue.shift();
      }
    })
  );

  saveSessionCache();
}

export default function LanguageSelector() {
  const language = useSyncExternalStore(
    subscribeLanguage,
    getClientLanguage,
    getServerLanguage
  );
  const [translating, setTranslating] = useState(false);

  useEffect(() => {
    let active = true;
    document.documentElement.lang = language;
    const run = async () => {
      if (language === "en") setTranslating(true);
      await translateDocument(language);
      if (active) setTranslating(false);
    };
    void run();
    return () => {
      active = false;
    };
  }, [language]);

  const changeLanguage = (nextLanguage: Language) => {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLanguage);
    window.dispatchEvent(new Event(LANGUAGE_EVENT));
  };

  return (
    <div
      aria-label="Language selector"
      style={{
        display: "inline-flex",
        padding: 3,
        gap: 2,
        border: "1px solid rgba(255,255,255,0.14)",
        borderRadius: 999,
        background: "rgba(15,23,42,0.58)",
      }}
    >
      {(["es", "en"] as const).map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={language === option}
          disabled={translating}
          onClick={() => changeLanguage(option)}
          style={{
            border: 0,
            borderRadius: 999,
            padding: "5px 8px",
            background: language === option ? "#F97316" : "transparent",
            color: language === option ? "#fff" : "#CBD5E1",
            cursor: translating ? "wait" : "pointer",
            fontSize: "0.7rem",
            fontWeight: 800,
            lineHeight: 1,
          }}
        >
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
