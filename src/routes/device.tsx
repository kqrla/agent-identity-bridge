import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, Laptop, LockKeyhole, Pause, RefreshCw } from "lucide-react";

import { AgentryFrame } from "@/components/agentry-frame";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/device")({
  component: DevicePage,
  head: () => ({
    meta: [
      { title: "agent computer — agentry" },
      { name: "description", content: "a persistent, owner-controlled computer for every agent." },
      { property: "og:title", content: "agent computer — agentry" },
      { property: "og:description", content: "a persistent, owner-controlled computer for every agent." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function DevicePage() {
  return (
    <AgentryFrame>
      <section className="page-hero">
        <div className="container device-layout">
          <div className="page-copy">
            <p className="eyebrow"><span className="status-light" />02 / compute</p>
            <h1 className="page-title">a computer that remembers where it left off.</h1>
            <p className="page-summary">
              give an agent a workspace with its own files, logins and state. pause it, come back tomorrow,
              and pick up where the work stopped.
            </p>
            <div className="page-actions">
              <Button asChild className="action-primary">
                <a href="https://github.com/tinkrland/spawnables" target="_blank" rel="noreferrer">
                  explore spawnables<ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="outline" className="action-secondary">
                <Link to="/idkit">back to the id kit<ArrowRight aria-hidden="true" /></Link>
              </Button>
            </div>
          </div>

          <div className="machine-scene" aria-label="illustration of a persistent agent workspace">
            <div className="machine-topline"><span>agent workspace / ava-01</span><span className="machine-lights"><i /><i /><i /></span></div>
            <div className="machine-screen">
              <div className="machine-brand"><Laptop aria-hidden="true" /><span>personal compute</span></div>
              <p className="machine-name">ava's workspace</p>
              <p className="machine-subtitle">state saved · ready to resume</p>
              <div className="machine-progress"><span /></div>
              <div className="machine-facts">
                <span><Check aria-hidden="true" />files stay</span>
                <span><LockKeyhole aria-hidden="true" />owner controlled</span>
                <span><Pause aria-hidden="true" />pauses between jobs</span>
              </div>
            </div>
            <div className="machine-base"><span /><span /><span /></div>
            <div className="machine-caption"><span><RefreshCw aria-hidden="true" />persistent by default</span><span>sample state</span></div>
          </div>
        </div>
      </section>

      <section className="device-principles">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">a workspace, not a hotel room</p>
              <h2 className="section-title">your machine. your choices.</h2>
            </div>
            <p className="section-description">bring the infrastructure, agent and model that fit your work.</p>
          </div>
          <div className="principle-grid">
            <article><span>01</span><h3>state that stays</h3><p>files, logins and progress can be there when the agent returns.</p></article>
            <article><span>02</span><h3>choose where it runs</h3><p>bring your own cloud, server or local machine.</p></article>
            <article><span>03</span><h3>bring your own agent</h3><p>the computer does not lock you into one model or agent.</p></article>
          </div>
        </div>
      </section>
    </AgentryFrame>
  );
}