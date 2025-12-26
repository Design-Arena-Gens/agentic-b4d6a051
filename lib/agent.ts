export interface AgentInput {
  furnitureName: string;
  furnitureType: string;
  targetAudience: string;
  tone: 'luxury' | 'modern' | 'family' | 'minimal' | 'custom';
  keyFeatures: string[];
  materials: string;
  roomSetting: string;
  pricePositioning: 'premium' | 'value' | 'balanced';
  brandVoice: string;
}

export interface AgentOutput {
  headline: string;
  subheadline: string;
  hook: string;
  body: string;
  bulletPoints: string[];
  closing: string;
  callToAction: string;
}

const toneDescriptors: Record<AgentInput['tone'], string[]> = {
  luxury: ['opulent', 'artisan-crafted', 'heirloom-worthy', 'meticulous detailing'],
  modern: ['sleek silhouette', 'contemporary lines', 'smart functionality', 'design-forward'],
  family: ['inviting', 'family-friendly durability', 'stain-resistant finishes', 'comfort-first design'],
  minimal: ['understated elegance', 'clean geometry', 'air-light profile', 'thoughtful simplicity'],
  custom: ['tailor-made', 'signature detailing', 'crafted-to-order', 'one-of-a-kind presence']
};

const priceDescriptors: Record<AgentInput['pricePositioning'], string> = {
  premium: 'Positioned for discerning buyers seeking investment pieces.',
  value: 'Accessibly priced without compromising craft or material integrity.',
  balanced: 'Delivers refined quality with a smart, mid-tier price point.'
};

function craftHeadline(input: AgentInput): string {
  const descriptor = toneDescriptors[input.tone][0];
  return `${capitalizeFirst(input.furnitureName)}: ${descriptor} ${capitalizeFirst(
    input.furnitureType
  )}`;
}

function craftSubheadline(input: AgentInput): string {
  const voice = input.brandVoice.trim()
    ? input.brandVoice
    : 'Refined craftsmanship, elevated living.';
  return `${voice} Designed for ${input.targetAudience.toLowerCase()}.`;
}

function craftHook(input: AgentInput): string {
  const tone = toneDescriptors[input.tone][1];
  return `Turn your ${input.roomSetting.toLowerCase()} into a ${tone}.`;
}

function craftBody(input: AgentInput): string {
  const materialPhrase = input.materials
    ? `Built with ${input.materials.toLowerCase()}`
    : 'Built with premium-grade materials';
  const features = input.keyFeatures.length
    ? input.keyFeatures.map((feature) => feature.trim()).filter(Boolean)
    : ['Thoughtfully engineered for everyday use'];
  const featureNarrative =
    features.length > 1
      ? `${features.slice(0, -1).join(', ')}, and ${features.slice(-1)}`
      : features[0];
  return `${materialPhrase}, this ${input.furnitureType.toLowerCase()} delivers ${featureNarrative.toLowerCase()} for ${input.targetAudience.toLowerCase()}. ${priceDescriptors[input.pricePositioning]}`;
}

function craftBullets(input: AgentInput): string[] {
  const tone = toneDescriptors[input.tone].slice(2);
  const features = input.keyFeatures.slice(0, 3).map((feature) => `• ${capitalizeFirst(feature)}`);
  return [...tone.map((item) => `• ${capitalizeFirst(item)}`), ...features].slice(0, 5);
}

function craftClosing(input: AgentInput): string {
  return `Invite ${input.targetAudience.toLowerCase()} to experience the ${input.furnitureName} in person—or let us arrange a curated consultation.`;
}

function craftCTA(input: AgentInput): string {
  const ctas = {
    premium: 'Schedule a private styling consultation',
    value: 'Secure yours before the next inventory drop',
    balanced: 'Reserve a showroom appointment today'
  };
  return ctas[input.pricePositioning];
}

function capitalizeFirst(phrase: string): string {
  if (!phrase.length) {
    return '';
  }
  return phrase.charAt(0).toUpperCase() + phrase.slice(1);
}

export function generateAd(input: AgentInput): AgentOutput {
  return {
    headline: craftHeadline(input),
    subheadline: craftSubheadline(input),
    hook: craftHook(input),
    body: craftBody(input),
    bulletPoints: craftBullets(input),
    closing: craftClosing(input),
    callToAction: craftCTA(input)
  };
}
