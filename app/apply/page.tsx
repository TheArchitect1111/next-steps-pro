import '../landing.css';

export const metadata = {
  title: 'Request your profile | Next Steps Pro',
  description: 'Start a Next Steps Pro profile inquiry through Efficiency Architects.',
};

export default function ApplyPage() {
  return (
    <main className="section" style={{ minHeight: '100vh' }}>
      <div className="section-inner" style={{ maxWidth: 760 }}>
        <a href="/" className="btn-ghost">← Back to Next Steps Pro</a>
        <header style={{ marginTop: 32 }}>
          <p className="section-label">NEXT STEPS PRO</p>
          <h1 className="section-title">Let’s build your <em>next step.</em></h1>
          <p className="section-sub">
            Tell us what you want your professional profile to accomplish.
            Our team will confirm the scope, timeline and payment arrangements before work begins.
          </p>
        </header>
        <section className="pricing-card" style={{ marginTop: 32 }}>
          <h2 className="pricing-name">Start your inquiry</h2>
          <p style={{ lineHeight: 1.7, margin: '16px 0' }}>
            On the Efficiency Architects contact form, include “Next Steps Pro” in your message,
            the type of profile you need, and the package you are interested in.
          </p>
          <a href="https://ea-payments.vercel.app/contact" className="pricing-btn">
            Continue to the EA contact form
          </a>
          <p style={{ lineHeight: 1.6, marginTop: 16, fontSize: 14 }}>
            This is an inquiry, not a purchase. No payment is collected on this page.
            Please do not include sensitive personal documents in your initial message.
          </p>
        </section>
        <a href="/#pricing" className="btn-ghost" style={{ marginTop: 24 }}>Review the packages</a>
      </div>
    </main>
  );
}
