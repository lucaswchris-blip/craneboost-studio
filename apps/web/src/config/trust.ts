/**
 * CREATIVE PROCESS & TRUST / CLARITY CONFIGURATION — CraneBoost Studio
 * Straightforward, transparent expectations for prospective clients.
 * No invented refund policies, no unrealistic delivery-time promises, no fake guarantees.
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
    description:
      'You explain your business, target audience, project scope, and objectives so we understand exactly what needs to be communicated.',
  },
  {
    number: '02',
    label: 'Step 2',
    title: 'Strategy',
    description:
      'CraneBoost Studio defines the creative direction, deliverables, visual requirements, and quotation before any work starts.',
  },
  {
    number: '03',
    label: 'Step 3',
    title: 'Production',
    description:
      'Design, animation, and content production begin after scope approval and confirmation of the required project deposit.',
  },
  {
    number: '04',
    label: 'Step 4',
    title: 'Delivery',
    description:
      'Completed assets go through the agreed review and revision process before final export files or scheduled posts are delivered.',
  },
];

export const TRUST_AND_CLARITY_ITEMS: TrustPolicyItem[] = [
  {
    number: '01',
    title: 'What Clients Receive',
    description:
      'Clean, ready-to-publish visual files (high-resolution PNG/JPG for static designs, MP4 for motion graphics) or approved monthly content calendars and reports for management clients.',
  },
  {
    number: '02',
    title: 'How Revisions Work',
    description:
      'Each deliverable includes one structured revision round focused on refining the approved direction. Additional revision rounds or scope changes are quoted clearly before execution.',
  },
  {
    number: '03',
    title: 'How Project Deposits Work',
    description:
      'One-time projects require an agreed deposit before production starts. The remaining payment follows the agreed delivery terms. Monthly packages are billed in advance for the service month with no automatic card charges.',
  },
  {
    number: '04',
    title: 'What Clients Need to Provide',
    description:
      'Existing brand logos/guidelines (if available), accurate product or offer details, high-resolution product photos or raw video footage for edits, and timely feedback during review.',
  },
  {
    number: '05',
    title: 'How Delivery Works',
    description:
      'Timelines are confirmed in your quotation based on scope and workload. Final assets are shared cleanly via cloud download link or scheduled directly for managed social media accounts.',
  },
  {
    number: '06',
    title: 'Monthly Management vs. One-Time Design',
    description:
      'One-time projects cover standalone deliverables (flyers, bundles, motion adverts, or campaigns). Monthly management provides ongoing planning, regular content design, captions, scheduling, and reporting each month.',
  },
];
