'use strict';

// Test authentication by calling the Wistia account endpoint
// Returns account info if the API key is valid
const test = (z, bundle) =>
  z.request({
    url: 'https://api.wistia.com/v1/account.json',
  });

module.exports = {
  // "custom" is the catch-all auth type for API key authentication
  type: 'custom',

  // Define the API key field that users fill in when connecting their account
  fields: [
    {
      key: 'apiKey',
      label: 'API Token',
      type: 'string',
      required: true,
      helpText:
        'Go to your Wistia Account Settings > API Access to generate your API token. Note: Only account owners can access this page.',
    },
  ],

  // Test method to verify credentials when user connects their account
  test,

  // Connection label shown in Zapier UI - uses the account name from Wistia
  connectionLabel: '{{json.name}}',
};
