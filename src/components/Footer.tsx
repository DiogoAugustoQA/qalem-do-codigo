import React from "react";
import Link from "next/link";
import { ExternalLink, ShieldCheck } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { NEWSLETTER_URL } from "@/data/editions";

export function Footer() {
  return (
    <footer
      className="mt-20 border-t"
      style={{
        backgroundColor: "var(--bg-surface)",
        borderColor: "var(--border-subtle)",
      }}
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-3">
            <BrandLogo size={34} />
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Uma newsletter e laboratório vivo de <strong>Diogo Augusto</strong> para ir além dos testes automatizados — unindo tecnologia, pessoas e propósitos.
            </p>
            <div
              className="inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-mono"
              style={{
                backgroundColor: "var(--bg-primary)",
                color: "var(--accent-emerald)",
                border: "1px solid var(--border-subtle)",
              }}
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Zero Dark Patterns • Zero Trackers Invasivos
            </div>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-xs font-mono uppercase tracking-wider font-bold" style={{ color: "var(--text-muted)" }}>
              Explorar
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/edicoes" className="hover:underline" style={{ color: "var(--text-secondary)" }}>
                  Acervo de Edições (2026)
                </Link>
              </li>
              <li>
                <Link href="/labs" className="hover:underline" style={{ color: "var(--text-secondary)" }}>
                  Laboratórios Interativos (NASA-TLX, Beleza Engana, Empatia)
                </Link>
              </li>
              <li>
                <Link href="/kids" className="hover:underline" style={{ color: "var(--accent-amber)" }}>
                  QAlém Kids — Arcade de Mini-Detetives de QA
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="hover:underline" style={{ color: "var(--text-secondary)" }}>
                  Sobre Diogo Augusto
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-wider font-bold" style={{ color: "var(--text-muted)" }}>
              Comunidade no LinkedIn
            </h2>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              Junte-se a <strong>680+ profissionais</strong> de QA, Produto e Design que debatem qualidade humana todos os meses.
            </p>
            <a
              href={NEWSLETTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-transform hover:scale-[1.02]"
              style={{
                backgroundColor: "var(--accent-emerald)",
                color: "#042016",
              }}
            >
              Acompanhar no LinkedIn
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div
          className="mt-10 border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs"
          style={{ borderColor: "var(--border-subtle)", color: "var(--text-muted)" }}
        >
          <p>© {new Date().getFullYear()} QAlém do Código — Diogo Augusto.</p>
          <p>Construído com Next.js, React 19, Tailwind v4 (OKLCH) e acessibilidade em primeiro lugar.</p>
        </div>
      </div>
    </footer>
  );
}
