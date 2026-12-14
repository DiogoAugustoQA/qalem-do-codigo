"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ScanEye,
  SlidersHorizontal,
  Sun,
  Moon,
  Contrast,
  Gamepad2,
  FlaskConical,
  BookOpen,
  Home,
  Menu,
  X,
  ExternalLink,
  Maximize2,
  Minimize2,
  UserRound,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useCognitive, FontScale, ThemeMode } from "@/context/CognitiveContext";
import { NEWSLETTER_URL } from "@/data/editions";

const NAV_ITEMS = [
  { href: "/", label: "Início", icon: Home },
  { href: "/edicoes", label: "Edições", icon: BookOpen },
  { href: "/labs", label: "Labs QA", icon: FlaskConical },
  { href: "/kids", label: "QAlém Kids", icon: Gamepad2, highlight: true },
  { href: "/sobre", label: "Sobre", icon: UserRound },
];

export function Navbar() {
  const pathname = usePathname();
  const {
    theme,
    fontScale,
    focusMode,
    xrayMode,
    setTheme,
    setFontScale,
    toggleFocusMode,
    toggleXrayMode,
  } = useCognitive();
  const [panelOpen, setPanelOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const togglePageFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      // ignore if browser blocks fullscreen
    }
  };

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-md"
      style={{
        backgroundColor: "color-mix(in oklch, var(--bg-primary) 88%, transparent)",
        borderColor: "var(--border-subtle)",
      }}
      data-qa-note="Skip-link + Landmark nav + Contraste >= 7:1"
    >
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:font-bold"
        style={{
          backgroundColor: "var(--accent-emerald)",
          color: "#062016",
        }}
      >
        Pular para o conteúdo principal
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" aria-label="QAlém do código — Página inicial">
          <BrandLogo />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-1.5">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition-all"
                style={{
                  backgroundColor: active
                    ? "color-mix(in oklch, var(--accent-emerald) 16%, transparent)"
                    : item.highlight
                    ? "color-mix(in oklch, var(--accent-amber) 14%, transparent)"
                    : "transparent",
                  color: active
                    ? "var(--accent-emerald)"
                    : item.highlight
                    ? "var(--accent-amber)"
                    : "var(--text-secondary)",
                  border: active
                    ? "1px solid color-mix(in oklch, var(--accent-emerald) 45%, transparent)"
                    : item.highlight
                    ? "1px solid color-mix(in oklch, var(--accent-amber) 40%, transparent)"
                    : "1px solid transparent",
                }}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls: X-Ray + Cognitive Comfort + LinkedIn */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleXrayMode}
            aria-pressed={xrayMode}
            title="Ativar Modo Raio-X QA: revela anotações de acessibilidade e heurísticas"
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-mono font-bold transition-all cursor-pointer"
            style={{
              backgroundColor: xrayMode
                ? "var(--accent-amber)"
                : "var(--bg-surface)",
              color: xrayMode ? "#111827" : "var(--text-secondary)",
              border: `1px solid ${
                xrayMode ? "var(--accent-amber)" : "var(--border-subtle)"
              }`,
            }}
          >
            <ScanEye className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Raio-X QA</span>
          </button>

          <button
            type="button"
            onClick={() => setPanelOpen((v) => !v)}
            aria-expanded={panelOpen}
            aria-label="Abrir Painel de Conforto Cognitivo e Acessibilidade"
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all cursor-pointer"
            style={{
              backgroundColor: panelOpen
                ? "color-mix(in oklch, var(--accent-emerald) 18%, transparent)"
                : "var(--bg-surface)",
              color: panelOpen ? "var(--accent-emerald)" : "var(--text-secondary)",
              border: `1px solid ${
                panelOpen ? "var(--accent-emerald)" : "var(--border-subtle)"
              }`,
            }}
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            <span className="hidden lg:inline">Conforto</span>
          </button>

          <button
            type="button"
            onClick={togglePageFullscreen}
            aria-pressed={isFullscreen}
            title={isFullscreen ? "Sair da tela cheia" : "Tela cheia"}
            aria-label={isFullscreen ? "Sair da tela cheia" : "Abrir em tela cheia"}
            className="hidden sm:inline-flex items-center justify-center rounded-xl p-2 text-xs font-semibold transition-all cursor-pointer"
            style={{
              backgroundColor: "var(--bg-surface)",
              color: "var(--text-secondary)",
              border: "1px solid var(--border-subtle)",
            }}
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href={NEWSLETTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-transform hover:scale-[1.02]"
            style={{
              backgroundColor: "var(--accent-emerald)",
              color: "#042016",
            }}
          >
            Assinar no LinkedIn
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label="Abrir menu"
            className="md:hidden inline-flex items-center justify-center rounded-xl p-2 cursor-pointer"
            style={{
              backgroundColor: "var(--bg-surface)",
              border: "1px solid var(--border-subtle)",
              color: "var(--text-primary)",
            }}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Cognitive Comfort Control Bar */}
      {panelOpen && (
        <div
          className="border-t px-4 py-4 sm:px-6"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-subtle)",
          }}
          role="region"
          aria-label="Painel de Conforto Cognitivo e Acessibilidade"
        >
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider font-bold" style={{ color: "var(--accent-emerald)" }}>
                Conforto de Leitura
              </p>
              <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                Escolha o tema e o tamanho da letra.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Theme Switch */}
              <div className="inline-flex rounded-xl p-1" style={{ backgroundColor: "var(--bg-primary)", border: "1px solid var(--border-subtle)" }}>
                {(
                  [
                    { id: "dark", label: "Escuro", icon: Moon },
                    { id: "light", label: "Claro", icon: Sun },
                    { id: "high-contrast", label: "Alto Contraste", icon: Contrast },
                  ] as { id: ThemeMode; label: string; icon: React.ElementType }[]
                ).map((t) => {
                  const Icon = t.icon;
                  const active = theme === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTheme(t.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold cursor-pointer transition-colors"
                      style={{
                        backgroundColor: active ? "var(--accent-emerald)" : "transparent",
                        color: active ? "#042016" : "var(--text-secondary)",
                      }}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {t.label}
                    </button>
                  );
                })}
              </div>

              {/* Font Scale */}
              <div className="inline-flex items-center gap-1 rounded-xl p-1" style={{ backgroundColor: "var(--bg-primary)", border: "1px solid var(--border-subtle)" }}>
                {([1, 1.125, 1.25] as FontScale[]).map((s, idx) => {
                  const labels = ["A", "A+", "A++"];
                  const active = fontScale === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setFontScale(s)}
                      aria-label={`Tamanho de fonte ${labels[idx]}`}
                      className="rounded-lg px-2.5 py-1.5 text-xs font-bold cursor-pointer"
                      style={{
                        backgroundColor: active ? "var(--accent-cyan)" : "transparent",
                        color: active ? "#041624" : "var(--text-secondary)",
                      }}
                    >
                      {labels[idx]}
                    </button>
                  );
                })}
              </div>

              {/* Focus Mode */}
              <button
                type="button"
                onClick={toggleFocusMode}
                aria-pressed={focusMode}
                className="rounded-xl px-3 py-2 text-xs font-semibold cursor-pointer"
                style={{
                  backgroundColor: focusMode
                    ? "var(--accent-emerald)"
                    : "var(--bg-primary)",
                  color: focusMode ? "#042016" : "var(--text-secondary)",
                  border: "1px solid var(--border-subtle)",
                }}
              >
                {focusMode ? "Modo Foco: ATIVO" : "Modo Foco (Baixa Carga)"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Nav */}
      {mobileOpen && (
        <nav
          aria-label="Navegação mobile"
          className="md:hidden border-t px-4 py-3 space-y-1.5"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-subtle)",
          }}
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold"
                style={{
                  backgroundColor: active
                    ? "color-mix(in oklch, var(--accent-emerald) 16%, transparent)"
                    : "transparent",
                  color: active ? "var(--accent-emerald)" : "var(--text-primary)",
                }}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => {
              togglePageFullscreen();
              setMobileOpen(false);
            }}
            className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold cursor-pointer"
            style={{
              backgroundColor: "var(--bg-primary)",
              color: "var(--text-primary)",
              border: "1px solid var(--border-subtle)",
            }}
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
            )}
            {isFullscreen ? "Sair da tela cheia" : "Abrir em tela cheia"}
          </button>

          <a
            href={NEWSLETTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold mt-2"
            style={{
              backgroundColor: "var(--accent-emerald)",
              color: "#042016",
            }}
          >
            Assinar no LinkedIn
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  );
}
