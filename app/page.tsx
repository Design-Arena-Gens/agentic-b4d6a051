'use client';

import { CSSProperties, FormEvent, useMemo, useState } from 'react';
import { AgentInput, AgentOutput, generateAd } from '../lib/agent';

const defaultInput: AgentInput = {
  furnitureName: 'Aurora Sofa',
  furnitureType: 'modular sofa',
  targetAudience: 'urban professionals',
  tone: 'modern',
  keyFeatures: ['modular chaise configuration', 'performance linen upholstery', 'hidden storage'],
  materials: 'solid oak frame and high-resilience foam',
  roomSetting: 'living room',
  pricePositioning: 'premium',
  brandVoice: 'Where architecture meets comfort.'
};

const toneOptions: { label: string; value: AgentInput['tone'] }[] = [
  { label: 'Luxury Showcase', value: 'luxury' },
  { label: 'Modern Statement', value: 'modern' },
  { label: 'Family Living', value: 'family' },
  { label: 'Minimal Elegance', value: 'minimal' },
  { label: 'Custom Atelier', value: 'custom' }
];

const priceOptions: { label: string; value: AgentInput['pricePositioning'] }[] = [
  { label: 'Premium Investment', value: 'premium' },
  { label: 'Value Driven', value: 'value' },
  { label: 'Balanced', value: 'balanced' }
];

export default function Page(): JSX.Element {
  const [form, setForm] = useState<AgentInput>(defaultInput);
  const [result, setResult] = useState<AgentOutput>(() => generateAd(defaultInput));
  const [featuresDraft, setFeaturesDraft] = useState(defaultInput.keyFeatures.join(', '));

  const personaDescriptor = useMemo(() => {
    switch (form.tone) {
      case 'luxury':
        return 'High-society curator emphasising exclusivity, craftsmanship, and heritage value.';
      case 'modern':
        return 'Design-led strategist focused on smart layouts, trending palettes, and urban appeal.';
      case 'family':
        return 'Lifestyle storyteller leaning into comfort, durability, and everyday living moments.';
      case 'minimal':
        return 'Gallery-inspired copywriter highlighting form, negative space, and quiet luxury.';
      case 'custom':
        return 'Bespoke atelier consultant underscoring personalization and made-to-order artistry.';
      default:
        return '';
    }
  }, [form.tone]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const nextFeatures = featuresDraft
      .split(',')
      .map((feature) => feature.trim())
      .filter(Boolean);
    const nextInput: AgentInput = {
      ...form,
      keyFeatures: nextFeatures
    };
    setForm(nextInput);
    setResult(generateAd(nextInput));
  };

  return (
    <main style={styles.page}>
      <section style={styles.heroPanel}>
        <div style={styles.heroContent}>
          <p style={styles.agentBadge}>Furniture Campaign Agent</p>
          <h1 style={styles.heroTitle}>Craft professional ads that sell your furniture instantly.</h1>
          <p style={styles.heroSubtitle}>
            Feed the agent a product profile and receive a showroom-ready headline, hook, and
            persuasive copy aligned with your brand voice.
          </p>
        </div>
        <div style={styles.personaCard}>
          <h2 style={styles.personaTitle}>Agent Persona</h2>
          <p style={styles.personaTone}>
            Active Mode: <strong>{toneOptions.find((option) => option.value === form.tone)?.label}</strong>
          </p>
          <p style={styles.personaDescriptor}>{personaDescriptor}</p>
          <p style={styles.personaBadge}>Purpose-built for professional furniture advertising teams.</p>
        </div>
      </section>

      <section style={styles.contentGrid}>
        <form style={styles.form} onSubmit={handleSubmit}>
          <h2 style={styles.sectionHeading}>Product Blueprint</h2>
          <label style={styles.label}>
            Furniture Name
            <input
              style={styles.input}
              value={form.furnitureName}
              onChange={(event) => setForm({ ...form, furnitureName: event.target.value })}
              required
            />
          </label>

          <label style={styles.label}>
            Furniture Type
            <input
              style={styles.input}
              value={form.furnitureType}
              onChange={(event) => setForm({ ...form, furnitureType: event.target.value })}
              placeholder="e.g. modular sofa, dining table"
              required
            />
          </label>

          <label style={styles.label}>
            Target Audience
            <input
              style={styles.input}
              value={form.targetAudience}
              onChange={(event) => setForm({ ...form, targetAudience: event.target.value })}
              placeholder="e.g. boutique hotels, young families"
              required
            />
          </label>

          <label style={styles.label}>
            Materials & Finishes
            <input
              style={styles.input}
              value={form.materials}
              onChange={(event) => setForm({ ...form, materials: event.target.value })}
              placeholder="e.g. solid walnut, Italian leather"
            />
          </label>

          <label style={styles.label}>
            Signature Features (comma separated)
            <textarea
              style={styles.textarea}
              value={featuresDraft}
              onChange={(event) => setFeaturesDraft(event.target.value)}
              rows={3}
              placeholder="e.g. handstitched seams, integrated lighting, soft-close drawers"
            />
          </label>

          <label style={styles.label}>
            Primary Room Setting
            <input
              style={styles.input}
              value={form.roomSetting}
              onChange={(event) => setForm({ ...form, roomSetting: event.target.value })}
              placeholder="e.g. living room, boutique lobby"
            />
          </label>

          <label style={styles.label}>
            Brand Voice
            <input
              style={styles.input}
              value={form.brandVoice}
              onChange={(event) => setForm({ ...form, brandVoice: event.target.value })}
              placeholder="e.g. Elevated coastal minimalism."
            />
          </label>

          <label style={styles.label}>
            Advertising Tone
            <select
              style={styles.select}
              value={form.tone}
              onChange={(event) =>
                setForm({
                  ...form,
                  tone: event.target.value as AgentInput['tone']
                })
              }
            >
              {toneOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label style={styles.label}>
            Price Positioning
            <select
              style={styles.select}
              value={form.pricePositioning}
              onChange={(event) =>
                setForm({
                  ...form,
                  pricePositioning: event.target.value as AgentInput['pricePositioning']
                })
              }
            >
              {priceOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <button style={styles.submit} type="submit">
            Generate Campaign Copy
          </button>
        </form>

        <article style={styles.outputPanel}>
          <h2 style={styles.sectionHeading}>Campaign Deliverables</h2>
          <div style={styles.outputBlock}>
            <h3 style={styles.outputLabel}>Headline</h3>
            <p style={styles.outputValue}>{result.headline}</p>
          </div>
          <div style={styles.outputBlock}>
            <h3 style={styles.outputLabel}>Subheadline</h3>
            <p style={styles.outputValue}>{result.subheadline}</p>
          </div>
          <div style={styles.outputBlock}>
            <h3 style={styles.outputLabel}>Hook</h3>
            <p style={styles.outputValue}>{result.hook}</p>
          </div>
          <div style={styles.outputBlock}>
            <h3 style={styles.outputLabel}>Narrative</h3>
            <p style={styles.outputValue}>{result.body}</p>
          </div>
          <div style={styles.outputBlock}>
            <h3 style={styles.outputLabel}>Highlights</h3>
            <ul style={styles.bulletList}>
              {result.bulletPoints.map((bullet, index) => (
                <li key={`${bullet}-${index}`} style={styles.bulletItem}>
                  {bullet.replace(/^•\s*/, '')}
                </li>
              ))}
            </ul>
          </div>
          <div style={styles.outputBlock}>
            <h3 style={styles.outputLabel}>Closing</h3>
            <p style={styles.outputValue}>{result.closing}</p>
          </div>
          <div style={styles.outputBlock}>
            <h3 style={styles.outputLabel}>Call to Action</h3>
            <p style={styles.cta}>{result.callToAction}</p>
          </div>
        </article>
      </section>
    </main>
  );
}

const styles: Record<string, CSSProperties> = {
  page: {
    padding: '3rem clamp(1.5rem, 4vw, 4rem)',
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '2.5rem'
  },
  heroPanel: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '1.5rem',
    alignItems: 'stretch'
  },
  heroContent: {
    background: '#0f172a',
    color: '#f8fafc',
    padding: '2.5rem',
    borderRadius: '18px',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
    boxShadow: '0 20px 40px rgba(15, 23, 42, 0.35)'
  },
  agentBadge: {
    textTransform: 'uppercase',
    letterSpacing: '0.2em',
    fontSize: '0.75rem',
    color: 'rgba(248, 250, 252, 0.75)'
  },
  heroTitle: {
    fontSize: '2.5rem',
    lineHeight: 1.1,
    margin: 0
  },
  heroSubtitle: {
    fontSize: '1rem',
    lineHeight: 1.8,
    color: 'rgba(248, 250, 252, 0.78)'
  },
  personaCard: {
    background: '#ffffff',
    padding: '2rem',
    borderRadius: '18px',
    border: '1px solid rgba(15, 23, 42, 0.08)',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    justifyContent: 'space-between'
  },
  personaTitle: {
    margin: 0,
    fontSize: '1.25rem',
    fontWeight: 600
  },
  personaTone: {
    margin: 0,
    fontSize: '0.95rem',
    color: '#475569'
  },
  personaDescriptor: {
    margin: 0,
    fontSize: '0.95rem',
    lineHeight: 1.6,
    color: '#0f172a'
  },
  personaBadge: {
    margin: 0,
    padding: '0.65rem 0.8rem',
    borderRadius: '10px',
    background: '#e2e8f0',
    fontSize: '0.85rem',
    fontWeight: 500,
    color: '#1e293b',
    alignSelf: 'flex-start'
  },
  contentGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '2rem',
    alignItems: 'start'
  },
  form: {
    background: '#ffffff',
    padding: '2rem',
    borderRadius: '18px',
    border: '1px solid rgba(15, 23, 42, 0.08)',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    boxShadow: '0 8px 24px rgba(15, 23, 42, 0.08)'
  },
  sectionHeading: {
    margin: 0,
    fontSize: '1.3rem',
    fontWeight: 600,
    color: '#0f172a'
  },
  label: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.35rem',
    fontSize: '0.9rem',
    color: '#1e293b'
  },
  input: {
    borderRadius: '10px',
    border: '1px solid rgba(15, 23, 42, 0.12)',
    padding: '0.75rem 1rem',
    fontSize: '0.95rem',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease'
  },
  textarea: {
    borderRadius: '10px',
    border: '1px solid rgba(15, 23, 42, 0.12)',
    padding: '0.75rem 1rem',
    fontSize: '0.95rem',
    resize: 'vertical',
    minHeight: '96px',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease'
  },
  select: {
    borderRadius: '10px',
    border: '1px solid rgba(15, 23, 42, 0.12)',
    padding: '0.75rem 1rem',
    fontSize: '0.95rem',
    backgroundColor: '#ffffff',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease'
  },
  submit: {
    marginTop: '0.5rem',
    background: '#2563eb',
    color: '#f8fafc',
    border: 'none',
    borderRadius: '12px',
    padding: '0.9rem 1.1rem',
    fontSize: '1rem',
    fontWeight: 600,
    cursor: 'pointer',
    boxShadow: '0 12px 24px rgba(37, 99, 235, 0.25)',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease'
  },
  outputPanel: {
    background: '#ffffff',
    padding: '2rem',
    borderRadius: '18px',
    border: '1px solid rgba(15, 23, 42, 0.08)',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
    boxShadow: '0 8px 24px rgba(15, 23, 42, 0.08)'
  },
  outputBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.4rem'
  },
  outputLabel: {
    margin: 0,
    fontSize: '0.85rem',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    color: '#64748b'
  },
  outputValue: {
    margin: 0,
    fontSize: '1rem',
    lineHeight: 1.7,
    color: '#0f172a'
  },
  bulletList: {
    margin: 0,
    paddingLeft: '1.2rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.3rem',
    color: '#0f172a'
  },
  bulletItem: {
    fontSize: '1rem',
    lineHeight: 1.6
  },
  cta: {
    margin: 0,
    fontSize: '1.05rem',
    fontWeight: 600,
    color: '#2563eb'
  }
};
