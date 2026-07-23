import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import ThemeToggle from './components/ThemeToggle';
import Button from './components/Button';
import Input from './components/Input';
import Modal from './components/Modal';
import Card from './components/Card';

function Section({ code, title, children }) {
  return (
    <section className="mb-16">
      <div className="flex items-baseline gap-3 mb-6 border-b border-[var(--border)] pb-3">
        <span className="font-mono text-xs text-[var(--amber)]">{code}</span>
        <h2 className="font-display text-xl font-semibold">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function Showcase() {
  const [modalOpen, setModalOpen] = useState(false);
  const [email, setEmail] = useState('');

  return (
    <div className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      <header className="sticky top-0 z-10 backdrop-blur bg-[var(--paper)]/80 border-b border-[var(--border)]">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <p className="font-mono text-[11px] tracking-widest text-[var(--muted)]">
              WEEK 3 · DAY 4
            </p>
            <h1 className="font-display text-xl font-semibold -mt-0.5">
              UI Component Kit
            </h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <Section code="BTN-01" title="Button">
          <div className="flex flex-wrap gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="accent">Accent</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="primary" disabled>
              Disabled
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-3 mt-4">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </div>
        </Section>

        <Section code="INP-01" title="Input">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl">
            <Input
              label="Email address"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              helperText="We'll never share your email."
            />
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              error="Must be at least 8 characters"
            />
          </div>
        </Section>

        <Section code="CRD-01" title="Card (composition)">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <Card>
              <Card.Header eyebrow="Plan" title="Starter" />
              <Card.Body>
                Reusable building blocks for small projects. Compose Header,
                Body and Footer freely.
              </Card.Body>
              <Card.Footer>
                <Button size="sm" variant="secondary" className="w-full">
                  Choose plan
                </Button>
              </Card.Footer>
            </Card>

            <Card>
              <Card.Header eyebrow="Plan" title="Pro" />
              <Card.Body>
                Everything in Starter, plus priority support and advanced
                theming controls.
              </Card.Body>
              <Card.Footer>
                <Button size="sm" variant="accent" className="w-full">
                  Choose plan
                </Button>
              </Card.Footer>
            </Card>

            <Card>
              <Card.Header eyebrow="Plan" title="Team" />
              <Card.Body>
                Share components across a whole workspace with shared
                tokens and themes.
              </Card.Body>
              <Card.Footer>
                <Button size="sm" variant="secondary" className="w-full">
                  Choose plan
                </Button>
              </Card.Footer>
            </Card>
          </div>
        </Section>

        <Section code="MDL-01" title="Modal">
          <Button variant="primary" onClick={() => setModalOpen(true)}>
            Open modal
          </Button>
          <Modal
            open={modalOpen}
            onClose={() => setModalOpen(false)}
            title="Confirm action"
            footer={
              <>
                <Button variant="secondary" onClick={() => setModalOpen(false)}>
                  Cancel
                </Button>
                <Button variant="accent" onClick={() => setModalOpen(false)}>
                  Confirm
                </Button>
              </>
            }
          >
            This dialog is built from the same Button component used
            everywhere else on the page, so every action stays visually
            consistent.
          </Modal>
        </Section>
      </main>

      <footer className="max-w-5xl mx-auto px-6 py-8 border-t border-[var(--border)] text-xs text-[var(--muted)] font-mono">
        Day 4 — Tailwind CSS · Reusable Components · Dark/Light Theme
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Showcase />
    </ThemeProvider>
  );
}
