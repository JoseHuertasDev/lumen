"use client";

import React, { useState, useEffect } from "react";
import {
  KeyRound,
  CheckCircle2,
  ExternalLink,
  X,
  ShieldCheck,
  Terminal,
  Check,
} from "lucide-react";
import type { AiProvider } from "@/types/book";

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  provider: AiProvider;
  onChangeProvider: (provider: AiProvider) => void;
  hasAgyCli: boolean;
  agyPath: string | null;
  apiKey: string;
  hasServerKey: boolean;
  onSaveKey: (key: string) => void;
}

export function ApiKeyModal({
  isOpen,
  onClose,
  provider,
  onChangeProvider,
  hasAgyCli,
  agyPath,
  apiKey,
  hasServerKey,
  onSaveKey,
}: ApiKeyModalProps) {
  const [draft, setDraft] = useState(apiKey);
  const [selectedProvider, setSelectedProvider] = useState<AiProvider>(provider);

  useEffect(() => {
    setDraft(apiKey);
    setSelectedProvider(provider);
  }, [apiKey, provider, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onChangeProvider(selectedProvider);
    if (selectedProvider === "gemini") {
      onSaveKey(draft);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2d2a24]/40 p-4 backdrop-blur-xs">
      <div className="relative w-full max-w-lg rounded-[1.25rem] border border-line bg-page p-6 shadow-[var(--shadow-lift)] sm:p-7">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-ink-soft transition hover:bg-raised hover:text-ink"
          aria-label="Cerrar"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-lumen-soft text-terracotta">
            {selectedProvider === "agy" ? (
              <Terminal className="h-5 w-5" />
            ) : (
              <KeyRound className="h-5 w-5" />
            )}
          </div>
          <div>
            <h2 className="font-storybook text-xl font-semibold tracking-[-0.01em] text-ink">
              Motor de Inteligencia Artificial
            </h2>
            <p className="text-sm text-ink-soft">
              Elegí cómo querés adaptar capítulos y generar ilustraciones.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Provider cards */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setSelectedProvider("agy")}
              className={`rounded-xl border p-4 text-left transition ${
                selectedProvider === "agy"
                  ? "border-terracotta bg-lumen-soft/60 ring-1 ring-terracotta"
                  : "border-line bg-paper/70 hover:border-line-strong hover:bg-raised/60"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                  <Terminal className="h-4 w-4 text-sage" />
                  Antigravity CLI
                </span>
                {selectedProvider === "agy" && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-terracotta text-white">
                    <Check className="h-3 w-3" />
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
                Sin API key. Usa tu sesión local de{" "}
                <code className="font-mono-lumen rounded border border-line bg-page px-1 py-0.5 text-[11px] text-ink">
                  agy
                </code>{" "}
                para texto e ilustraciones.
              </p>
              <p
                className={`mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold ${
                  hasAgyCli ? "text-sage-deep" : "text-wax"
                }`}
              >
                {hasAgyCli ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-sage" />
                    agy detectado en esta Mac
                  </>
                ) : (
                  <>
                    <X className="h-3.5 w-3.5 text-wax" />
                    agy no encontrado
                  </>
                )}
              </p>
            </button>

            <button
              type="button"
              onClick={() => setSelectedProvider("gemini")}
              className={`rounded-xl border p-4 text-left transition ${
                selectedProvider === "gemini"
                  ? "border-terracotta bg-lumen-soft/60 ring-1 ring-terracotta"
                  : "border-line bg-paper/70 hover:border-line-strong hover:bg-raised/60"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                  <KeyRound className="h-4 w-4 text-terracotta" />
                  Gemini API Key
                </span>
                {selectedProvider === "gemini" && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-terracotta text-white">
                    <Check className="h-3 w-3" />
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
                Llamadas directas y más rápidas con tu clave de Google AI Studio.
              </p>
              <p className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold text-ink-soft">
                {apiKey || hasServerKey ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-sage" />
                    <span className="text-sage-deep">Clave configurada</span>
                  </>
                ) : (
                  "Requiere API key"
                )}
              </p>
            </button>
          </div>

          {selectedProvider === "agy" ? (
            <div className="rounded-xl border border-sage/25 bg-sage-soft p-4 text-xs leading-relaxed text-sage-deep">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                <div>
                  <p className="font-semibold">
                    Listo para usar sin API key ni billing extra
                  </p>
                  <p className="mt-1 text-ink-soft">
                    Lumen ejecuta{" "}
                    <code className="font-mono-lumen rounded border border-line bg-paper px-1.5 py-0.5 text-[11px] text-ink">
                      {agyPath || "agy"}
                    </code>{" "}
                    en modo no-interactivo para adaptar el texto y generar
                    ilustraciones con tu sesión de Antigravity.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {hasServerKey && (
                <div className="flex items-start gap-2.5 rounded-xl border border-sage/25 bg-sage-soft p-3 text-xs text-sage-deep">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                  <div>
                    <strong>Clave detectada en el servidor</strong> (
                    <code className="font-mono-lumen rounded border border-line bg-paper px-1 py-0.5 text-[11px] text-ink">
                      .env.local
                    </code>
                    ). Podés dejar vacío el campo para usarla.
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="gemini-key-input"
                  className="mb-1.5 block text-sm font-semibold text-ink"
                >
                  Tu clave de Google AI Studio (Gemini)
                </label>
                <input
                  id="gemini-key-input"
                  type="password"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="AIzaSy..."
                  className="font-mono-lumen w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-soft/60 focus:border-terracotta focus:bg-page focus:outline-none"
                />
              </div>

              <div className="flex items-start gap-2 rounded-xl border border-line bg-paper p-3 text-xs text-ink-soft">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                <p>
                  Se guarda solo en tu navegador (
                  <code className="font-mono-lumen rounded border border-line bg-page px-1 py-0.5 text-[11px] text-ink">
                    localStorage
                  </code>
                  ) y se envía únicamente a tu servidor local.
                </p>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            {selectedProvider === "gemini" ? (
              <a
                href="https://aistudio.google.com/apikey"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta hover:underline"
              >
                Obtener clave en AI Studio
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : (
              <span className="text-xs text-ink-soft">
                Modo local con Antigravity CLI
              </span>
            )}

            <div className="flex items-center gap-2">
              {selectedProvider === "gemini" && apiKey && (
                <button
                  type="button"
                  onClick={() => {
                    setDraft("");
                    onSaveKey("");
                  }}
                  className="rounded-xl px-3.5 py-2 text-sm font-semibold text-ink-soft transition hover:bg-raised hover:text-ink"
                >
                  Borrar clave
                </button>
              )}
              <button
                type="submit"
                className="btn-ink-primary rounded-xl px-5 py-2.5 text-sm font-semibold"
              >
                Guardar configuración
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
