declare global {
  var __env: {
    apiCatalogUrl?: string;
    apiBookingsUrl?: string;
    apiReportUrl?: string;
    apiAuditUrl?: string;
  } | undefined;
}

const runtime = globalThis.__env ?? {};
const origin = globalThis.location?.origin ?? 'https://campuslab.ddns.net';

export const environment = {
  production: true,

  apiCatalogUrl: 'https://u7k9elqrre.execute-api.us-east-1.amazonaws.com/catalog/',
  apiBookingsUrl: 'https://u7k9elqrre.execute-api.us-east-1.amazonaws.com/bookings/',
  apiReportUrl: 'https://u7k9elqrre.execute-api.us-east-1.amazonaws.com/report/',
  apiAuditUrl: 'https://u7k9elqrre.execute-api.us-east-1.amazonaws.com/audit/',

  azure: {
    clientId: 'e03479f6-d22d-4624-aa81-6e724d570329',
    tenantId: 'bda559f7-26d8-4062-88a2-da66f2286b5f',
    authority: 'https://login.microsoftonline.com/bda559f7-26d8-4062-88a2-da66f2286b5f',
    redirectUri: 'https://campuslab.ddns.net',
    postLogoutRedirectUri: 'https://campuslab.ddns.net',
    protectedResourceScopes: [
      'api://e03479f6-d22d-4624-aa81-6e724d570329/archivos'
    ],
  }
};

export {};
