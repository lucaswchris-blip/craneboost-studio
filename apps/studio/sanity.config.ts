import { defineConfig, type DocumentActionComponent } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './schemas';
import { structure } from './structure';

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'x0ql6e1n';
const dataset = process.env.SANITY_STUDIO_DATASET || 'production';
const previewBaseUrl = process.env.SANITY_STUDIO_PREVIEW_URL || 'https://craneboost-studio.pages.dev';

const PreviewDraftAction: DocumentActionComponent = (props) => {
  const doc = (props.draft || props.published) as Record<string, unknown> | null;
  if (!doc) return null;

  let path = '/';
  if (props.type === 'project') {
    const slug = (doc.slug as { current?: string } | undefined)?.current;
    path = slug ? `/work/${slug}` : '/work';
  } else if (props.type === 'service' || props.type === 'pricingPackage' || props.type === 'pricingSettings') {
    path = '/services';
  } else if (props.type === 'aboutPage') {
    path = '/about';
  }

  return {
    label: 'Preview Draft on Site',
    onHandle: () => {
      const url = new URL('/preview', previewBaseUrl);
      url.searchParams.set('path', path);
      window.open(url.toString(), '_blank', 'noopener,noreferrer');
      props.onComplete();
    },
  };
};

export default defineConfig({
  name: 'craneboost-studio',
  title: 'CraneBoost CMS',
  projectId,
  dataset,
  plugins: [structureTool({ structure }), visionTool()],
  schema: {
    types: schemaTypes,
  },
  document: {
    actions: (prev) => [...prev, PreviewDraftAction],
  },
});
