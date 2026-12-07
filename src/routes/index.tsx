import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  AtSign,
  Bot,
  Laptop,
  MessageCircle,
  Network,
  Phone,
} from "lucide-react";

import { AgentryFrame } from "@/components/agentry-frame";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "agentry — agent identity kits" },
      { name: "description", content: "one identity, a persistent computer and a phone sidecar for every agent." },
      { property: "og:title", content: "agentry — agent identity kits" },
      { property: "og:description", content: "one identity, a persistent computer and a phone sidecar for every agent." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Index() {
  return (
    <AgentryFrame>
      <section className="home-hero">
        <div className="container hero-layout">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-light" />agent identity / kit 001</p>
            <h1 className="hero-title">
              one identity.<br />
              <span>every way to reach your agent.</span>
            </h1>
            <p className="hero-summary">
              give every agent its own persistent computer, name, number, inbox and a2a endpoint.
              pair it with a cloud phone when mobile apps matter.
            </p>
            <div className="hero-actions">
              <Button asChild className="action-primary">
                <Link to="/idkit">
                  explore the id kit
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="action-secondary">
                <Link to="/contact">see how it connects</Link>
              </Button>
            </div>
            <p className="hero-footnote"><span aria-hidden="true">↳</span> one agent. more ways in.</p>
          </div>

          <div className="identity-console" aria-label="sample agent identity dashboard">
            <div className="console-head">
              <span><span className="console-mark" aria-hidden="true">a</span> sample kit / ava-01</span>
              <span className="console-state"><span className="status-light" />identity ready</span>
            </div>
            <div className="metric-grid" role="list">
              <article className="metric-tile" data-tone="signal" role="listitem">
                <div className="metric-heading"><span>agent id</span><Bot aria-hidden="true" /></div>
                <div className="metric-value">ava-01</div>
                <div className="metric-caption">one stable identity</div>
              </article>
              <article className="metric-tile" data-tone="cyan" role="listitem">
                <div className="metric-heading"><span>a2a route</span><Network aria-hidden="true" /></div>
                <div className="metric-value">linked</div>
                <div className="metric-caption">agent to agent</div>
              </article>
              <article className="metric-tile" data-tone="amber" role="listitem">
                <div className="metric-heading"><span>phone</span><Phone aria-hidden="true" /></div>
                <div className="metric-value">+1 202</div>
                <div className="metric-caption">voice + messages</div>
              </article>
              <article className="metric-tile" data-tone="cyan" role="listitem">
                <div className="metric-heading"><span>email</span><AtSign aria-hidden="true" /></div>
                <div className="metric-value metric-email">ava@demo.agentry.dev</div>
                <div className="metric-caption">its own inbox</div>
              </article>
              <article className="metric-tile" data-tone="signal" role="listitem">
                <div className="metric-heading"><span>computer</span><Laptop aria-hidden="true" /></div>
                <div className="metric-value">persistent</div>
                <div className="metric-caption">its own workspace</div>
              </article>
              <article className="metric-tile" data-tone="amber" role="listitem">
                <div className="metric-heading"><span>finance</span><MessageCircle aria-hidden="true" /></div>
                <div className="metric-value">soon</div>
                <div className="metric-caption">more in the works</div>
              </article>
            </div>
            <div className="console-foot">
              <span>all endpoints / one agent</span>
              <span>demo identity · not connected</span>
            </div>
          </div>
        </div>
      </section>

      <section className="kit-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">the pieces</p>
              <h2 className="section-title">one agent. all the doors.</h2>
            </div>
            <p className="section-description">
              a practical identity kit for agents that need to talk, work and be found outside a chat window.
            </p>
          </div>
          <div className="product-grid">
            <Link className="product-link" to="/contact">
              <article className="product-card">
                <div className="product-icon" data-tone="amber"><Phone aria-hidden="true" /></div>
                <p className="product-index">01 / reach</p>
                <h3>a number and an inbox</h3>
                <p>phone, email, whatsapp and a2a, joined to one agent identity.</p>
                <span className="product-arrow" aria-hidden="true"><ArrowUpRight /></span>
              </article>
            </Link>
            <Link className="product-link" to="/device">
              <article className="product-card">
                <div className="product-icon" data-tone="cyan"><Laptop aria-hidden="true" /></div>
                <p className="product-index">02 / compute</p>
                <h3>a computer of its own</h3>
                <p>a persistent linux or other workspace, with an optional cloud-phone sidecar.</p>
                <span className="product-arrow" aria-hidden="true"><ArrowUpRight /></span>
              </article>
            </Link>
            <Link className="product-link" to="/finance">
              <article className="product-card">
                <div className="product-icon" data-tone="signal"><AtSign aria-hidden="true" /></div>
                <p className="product-index">03 / finance</p>
                <h3>money, with a record</h3>
                <p>financial identity and controls are taking shape.</p>
                <span className="product-arrow" aria-hidden="true"><ArrowUpRight /></span>
              </article>
            </Link>
          </div>
        </div>
      </section>
    </AgentryFrame>
  );
}