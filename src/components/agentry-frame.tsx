import { useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";

const navigation = [
  { label: "id kit", to: "/idkit" },
  { label: "contact", to: "/contact" },
  { label: "device", to: "/device" },
  { label: "finance", to: "/finance" },
] as const;

export function AgentryFrame({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <div className="site-frame">
      <header className="site-header">
        <div className="site-header-inner">
          <Link className="site-brand" to="/" aria-label="agentry home">
            <span className="brand-symbol" aria-hidden="true">a</span>
            <span className="brand-word">agentry</span>
          </Link>

          <nav className={`site-nav${menuOpen ? " site-nav-open" : ""}`} aria-label="main navigation">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`site-nav-link${pathname === item.to ? " is-active" : ""}`}
                aria-current={pathname === item.to ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Button asChild className="header-cta" size="sm">
            <Link to="/idkit">
              view the id kit
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>

          <Button
            className="menu-toggle"
            variant="outline"
            size="icon"
            type="button"
            aria-label={menuOpen ? "close navigation" : "open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </header>

      <main className="site-main">{children}</main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <Link className="footer-brand" to="/">agentry<span aria-hidden="true">.</span></Link>
            <p className="footer-note">an identity layer for agents beyond the chat.</p>
          </div>
          <div className="footer-meta">
            <span>built to connect</span>
            <Link to="/idkit">agent identity / 001</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}