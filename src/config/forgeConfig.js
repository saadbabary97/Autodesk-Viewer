// Autodesk Forge Configuration
// You need to get these credentials from https://forge.autodesk.com/
// Create a new app and get your Client ID and Client Secret

export const FORGE_CONFIG = {
  // Replace these with your actual Forge app credentials
  CLIENT_ID: process.env.REACT_APP_FORGE_CLIENT_ID || 'YOUR_CLIENT_ID_HERE',
  CLIENT_SECRET: process.env.REACT_APP_FORGE_CLIENT_SECRET || 'YOUR_CLIENT_SECRET_HERE',
  
  // Forge API endpoints
  BASE_URL: 'https://developer.api.autodesk.com',
  
  // Viewer settings
  VIEWER_OPTIONS: {
    env: 'AutodeskProduction',
    api: 'derivativeV2',
    getAccessToken: null // Will be set dynamically
  }
};

// Environment check
export const isConfigured = () => {
  return FORGE_CONFIG.CLIENT_ID !== 'YOUR_CLIENT_ID_HERE' && 
         FORGE_CONFIG.CLIENT_SECRET !== 'YOUR_CLIENT_SECRET_HERE';
};

// Instructions for setup
export const SETUP_INSTRUCTIONS = `
To use this Autodesk Forge Viewer app, you need to:

1. Go to https://forge.autodesk.com/
2. Sign in with your Autodesk account
3. Create a new app
4. Get your Client ID and Client Secret
5. Set the following environment variables:
   - REACT_APP_FORGE_CLIENT_ID=your_client_id
   - REACT_APP_FORGE_CLIENT_SECRET=your_client_secret

Or update the config values directly in src/config/forgeConfig.js
`;
