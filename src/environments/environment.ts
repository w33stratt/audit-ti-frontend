// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

import { EnvironmentInterface } from './environtment.interface';

export const environment: EnvironmentInterface = {
  production: false,

  // API_BASE_URL: 'http://localhost:3000',
  API_BASE_URL: 'https://api-prod.gmf-aeroasia.co.id/v1/audit-ti',

  notifUrl:
    'https://api-dev.gmf-aeroasia.co.id/innovation/utils/v1/api/notification',
  reviewUrl: 'https://api-dev.gmf-aeroasia.co.id/utils/review',

  mediaUrl: 'https://api.gmf-aeroasia.co.id/innovation/utils/v1/api/media',
  mediaUrlV2: 'https://api-prod.gmf-aeroasia.co.id/v2/utils/media',
  soeUrl: 'https://api-prod.gmf-aeroasia.co.id/v2/soe',

  BASE_URL_API_KEY: '274D-25E9-B73A-FBC4',
  mediaApiKey: '274D-25E9-B73A-FBC4',
  soeApiKey: '543C-EF0B-4137-A27F',
  reviewApiKey: 'E7B8-48B9-FD36-E02F-56F3',

  localKey: 'st+NnHcipOHKvd0WCcBjqLKbo9nV8sY0',

  keycloakUrl: 'https://auth.gmf-aeroasia.co.id/auth',
  realm: 'gmfapp',
  keycloakClientId: 'audit-ti-web',
};
