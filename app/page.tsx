export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6">
          Chrome Extension
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Hide Distracting Slack Channels<br />
          <span className="text-[#58a6ff]">During Deep Work</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Focus Mode silences noisy Slack channels and DMs while you code.
          Only urgent mentions break through — everything else waits.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Focus Mode — $9/mo
        </a>
        <p className="mt-3 text-xs text-[#8b949e]">Cancel anytime. 7-day free trial.</p>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">🔕</div>
            <h3 className="font-semibold text-white mb-1">Hide Any Channel</h3>
            <p className="text-sm text-[#8b949e]">Pick channels and DMs to vanish during focus sessions. One click to restore.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">🚨</div>
            <h3 className="font-semibold text-white mb-1">Smart Urgent Alerts</h3>
            <p className="text-sm text-[#8b949e]">Keywords like "urgent" or "prod down" still notify you. Nothing critical slips through.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">⏱️</div>
            <h3 className="font-semibold text-white mb-1">Session Timers</h3>
            <p className="text-sm text-[#8b949e]">Set 25, 50, or 90-minute focus blocks. Channels auto-restore when time is up.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20 text-center">
        <h2 className="text-2xl font-bold text-white mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$9</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-sm text-[#c9d1d9] space-y-3 text-left mb-8">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Unlimited focus sessions</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Hide unlimited channels &amp; DMs</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Smart urgent keyword alerts</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Session timer presets</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Works on Slack web &amp; desktop</li>
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Start Free Trial
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          <div className="border-b border-[#30363d] pb-6">
            <h3 className="font-semibold text-white mb-2">Does it work with the Slack desktop app?</h3>
            <p className="text-sm text-[#8b949e]">The extension targets Slack in Chrome. For the desktop app, use Slack&apos;s web version at app.slack.com — it works identically.</p>
          </div>
          <div className="border-b border-[#30363d] pb-6">
            <h3 className="font-semibold text-white mb-2">Will my teammates know I&apos;m in focus mode?</h3>
            <p className="text-sm text-[#8b949e]">No. Focus Mode is entirely local to your browser. Optionally set a Slack status manually to let others know you&apos;re heads-down.</p>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-2">Can I cancel anytime?</h3>
            <p className="text-sm text-[#8b949e]">Yes. Cancel from your billing dashboard with one click. You keep access until the end of your billing period.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-8 text-xs text-[#8b949e]">
        &copy; {new Date().getFullYear()} Slack Channel Focus Mode. Not affiliated with Slack Technologies.
      </footer>
    </main>
  )
}
