import { ThemeSwitcher } from './components/ThemeSwitcher'
import { Button } from './components/Button'
import { TextInput } from './components/TextInput'
import { Card } from './components/Card'
import { Toggle } from './components/Toggle'
import { Badge } from './components/Badge'

function App() {
  return (
    <div className="min-h-screen bg-bg-canvas transition-colors">
      {/* Header */}
      <header className="border-b border-border-default bg-bg-surface">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-text-primary">Semantic Tokens PoC</h1>
            <p className="text-sm text-text-secondary">Multi-theme component library demo</p>
          </div>
          <ThemeSwitcher />
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-4xl mx-auto px-6 py-10 space-y-10">

        {/* Architecture explanation */}
        <section className="bg-bg-surface border border-border-default rounded-xl p-6">
          <h2 className="text-lg font-semibold text-text-primary mb-2">How it works</h2>
          <p className="text-sm text-text-secondary leading-relaxed">
            Components below use <strong className="text-text-primary">semantic tokens</strong> like{' '}
            <code className="text-xs bg-bg-surface-raised px-1.5 py-0.5 rounded border border-border-default text-text-primary">--color-action-primary</code>{' '}
            instead of raw colors. Each theme remaps these tokens to different foundation values.
            Switch themes above — no component code changes.
          </p>
        </section>

        {/* Buttons */}
        <section>
          <h2 className="text-base font-semibold text-text-primary mb-1">Buttons</h2>
          <p className="text-sm text-text-secondary mb-4">
            Use <code className="text-xs bg-bg-surface-raised px-1.5 py-0.5 rounded border border-border-default text-text-primary">action-primary</code> and{' '}
            <code className="text-xs bg-bg-surface-raised px-1.5 py-0.5 rounded border border-border-default text-text-primary">action-secondary</code> semantic tokens
          </p>
          <div className="flex flex-wrap gap-4">
            <Button variant="primary">Primary Action</Button>
            <Button variant="secondary">Secondary Action</Button>
            <Button variant="primary" disabled className="opacity-50 cursor-not-allowed">Disabled</Button>
          </div>
        </section>

        {/* Text Inputs */}
        <section>
          <h2 className="text-base font-semibold text-text-primary mb-1">Text Inputs</h2>
          <p className="text-sm text-text-secondary mb-4">
            Use <code className="text-xs bg-bg-surface-raised px-1.5 py-0.5 rounded border border-border-default text-text-primary">input-*</code> semantic tokens for background, border, text, and placeholder
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
            <TextInput label="Full name" placeholder="Jane Doe" />
            <TextInput label="Email" placeholder="jane@example.com" type="email" />
          </div>
        </section>

        {/* Cards */}
        <section>
          <h2 className="text-base font-semibold text-text-primary mb-1">Cards</h2>
          <p className="text-sm text-text-secondary mb-4">
            Use <code className="text-xs bg-bg-surface-raised px-1.5 py-0.5 rounded border border-border-default text-text-primary">bg-surface</code>,{' '}
            <code className="text-xs bg-bg-surface-raised px-1.5 py-0.5 rounded border border-border-default text-text-primary">text-primary</code>,{' '}
            <code className="text-xs bg-bg-surface-raised px-1.5 py-0.5 rounded border border-border-default text-text-primary">border-default</code> semantic tokens
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card title="Foundation Tokens" description="Raw color palette values like --color-brand-midnight and --color-neutral-200. Named by visual identity, never used directly in components.">
              <div className="flex gap-2 flex-wrap">
                <Badge>palette</Badge>
                <Badge>raw values</Badge>
              </div>
            </Card>
            <Card title="Semantic Tokens" description="Role-based names like --color-action-primary and --color-bg-canvas. Components consume only these — themes remap them.">
              <div className="flex gap-2 flex-wrap">
                <Badge>role-based</Badge>
                <Badge>themeable</Badge>
              </div>
            </Card>
          </div>
        </section>

        {/* Toggles */}
        <section>
          <h2 className="text-base font-semibold text-text-primary mb-1">Toggles</h2>
          <p className="text-sm text-text-secondary mb-4">
            Use <code className="text-xs bg-bg-surface-raised px-1.5 py-0.5 rounded border border-border-default text-text-primary">toggle-active-track</code>,{' '}
            <code className="text-xs bg-bg-surface-raised px-1.5 py-0.5 rounded border border-border-default text-text-primary">toggle-inactive-track</code>,{' '}
            <code className="text-xs bg-bg-surface-raised px-1.5 py-0.5 rounded border border-border-default text-text-primary">toggle-knob</code> semantic tokens
          </p>
          <div className="flex flex-col gap-4">
            <Toggle label="Enable notifications" defaultChecked />
            <Toggle label="Dark mode preference" />
            <Toggle label="Auto-save drafts" defaultChecked />
          </div>
        </section>

        {/* Badges */}
        <section>
          <h2 className="text-base font-semibold text-text-primary mb-1">Badges</h2>
          <p className="text-sm text-text-secondary mb-4">
            Use <code className="text-xs bg-bg-surface-raised px-1.5 py-0.5 rounded border border-border-default text-text-primary">badge-bg</code> and{' '}
            <code className="text-xs bg-bg-surface-raised px-1.5 py-0.5 rounded border border-border-default text-text-primary">badge-text</code> semantic tokens
          </p>
          <div className="flex flex-wrap gap-2">
            <Badge>Design System</Badge>
            <Badge>Semantic Tokens</Badge>
            <Badge>Multi-theme</Badge>
            <Badge>React</Badge>
            <Badge>Tailwind</Badge>
          </div>
        </section>

        {/* Token mapping table */}
        <section className="bg-bg-surface border border-border-default rounded-xl p-6">
          <h2 className="text-lg font-semibold text-text-primary mb-4">Token Mapping Reference</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-border-strong">
                  <th className="py-2 pr-4 text-text-secondary font-medium">Semantic Token</th>
                  <th className="py-2 pr-4 text-text-secondary font-medium">Light</th>
                  <th className="py-2 pr-4 text-text-secondary font-medium">Dark</th>
                  <th className="py-2 text-text-secondary font-medium">Brand Alt</th>
                </tr>
              </thead>
              <tbody className="text-text-primary">
                <tr className="border-b border-border-default">
                  <td className="py-2 pr-4 font-mono text-xs text-text-secondary">--color-bg-canvas</td>
                  <td className="py-2 pr-4">neutral-50</td>
                  <td className="py-2 pr-4">neutral-900</td>
                  <td className="py-2">primary-dark</td>
                </tr>
                <tr className="border-b border-border-default">
                  <td className="py-2 pr-4 font-mono text-xs text-text-secondary">--color-action-primary</td>
                  <td className="py-2 pr-4">primary-dark (#14394C)</td>
                  <td className="py-2 pr-4">primary-light (#DEF154)</td>
                  <td className="py-2">primary-light (#DEF154)</td>
                </tr>
                <tr className="border-b border-border-default">
                  <td className="py-2 pr-4 font-mono text-xs text-text-secondary">--color-text-primary</td>
                  <td className="py-2 pr-4">neutral-900</td>
                  <td className="py-2 pr-4">neutral-50</td>
                  <td className="py-2">neutral-50</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4 font-mono text-xs text-text-secondary">--color-toggle-active-track</td>
                  <td className="py-2 pr-4">primary-dark (#14394C)</td>
                  <td className="py-2 pr-4">primary-light (#DEF154)</td>
                  <td className="py-2">primary-light (#DEF154)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border-default bg-bg-surface mt-auto">
        <div className="max-w-4xl mx-auto px-6 py-4 text-center">
          <p className="text-xs text-text-disabled">
            Semantic Token Theming PoC — Demonstrating the abstraction layer between raw palette tokens and UI components
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
