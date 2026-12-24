/**
 * CREATIVE PROCESS & TRUST / CLARITY CONFIGURATION — CraneBoost Studio
 * Short, plain-English terms. No invented guarantees or refund policies.
 */

export interface ProcessStep {
  number: string;
  label: string;
  title: string;
  description: string;
}

export interface TrustPolicyItem {
  number: string;
  title: string;
  description: string;
}

export const CREATIVE_PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    label: 'Step 1',
    title: 'Discovery',
    description: 'Tell us about your business, audience, and project goals.',
  },
  {
    number: '02',
    label: 'Step 2',
    title: 'Strategy',
    description: 'We confirm the creative direction, deliverables, and final quote.',
  },
  {
    number: '03',
    label: 'Step 3',
    title: 'Production',
    description: 'Design or animation starts after approval and the agreed deposit.',
  },
  {
    number: '04',
    label: 'Step 4',
    title: 'Delivery',
    description: 'We review together, complete agreed revisions, and deliver final files.',
  },
];

export const TRUST_AND_CLARITY_ITEMS: TrustPolicyItem[] = [
  {
    number: '01',
    title: 'What You Receive',
    description:
      'Ready-to-post PNG/JPG designs, MP4 motion videos, or monthly content calendars and reports for managed accounts.',
  },
  {
    number: '02',
    title: 'Revisions',
    description:
      'Each deliverable includes one structured revision round. Extra revisions or new scope changes are quoted clearly first.',
  },
  {
    number: '03',
    title: 'Deposits & Payment',
    description:
      'One-time projects require an agreed deposit before work starts, with the balance following delivery terms. Monthly plans are invoiced per month with no automatic card charges.',
  },
  {
    number: '04',
    title: 'What We Need From You',
    description:
      'Your logo (if available), accurate offer details, product photos or raw video clips, and timely review feedback.',
  },
  {
    number: '05',
    title: 'Delivery',
    description:
      'Delivery dates are confirmed in your quote based on scope. Final files are sent via download link or scheduled directly for managed pages.',
  },
  {
    number: '06',
    title: 'Monthly vs. One-Time Work',
    description:
      'One-time projects cover standalone flyers, bundles, or motion adverts. Monthly management gives you ongoing planning, posts, captions, and reporting.',
  },
];
