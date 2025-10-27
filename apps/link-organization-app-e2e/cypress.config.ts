import { nxE2EPreset } from '@nx/cypress/plugins/cypress-preset';
import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    ...nxE2EPreset(__filename, {
      cypressDir: 'src',
      bundler: 'vite',
      webServerCommands: {
        default: 'npx nx run @link-organization-repo/link-organization-app:dev',
        production:
          'npx nx run @link-organization-repo/link-organization-app:preview',
      },
      ciWebServerCommand:
        'npx nx run @link-organization-repo/link-organization-app:preview',
      ciBaseUrl: 'http://localhost:4200',
    }),
    baseUrl: 'http://localhost:4200',
  },
});
