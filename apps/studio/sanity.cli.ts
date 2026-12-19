import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'x0ql6e1n',
    dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  },
  studioHost: 'craneboost-studio',
  autoUpdates: false,
});
