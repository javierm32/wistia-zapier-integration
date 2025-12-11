'use strict';

// This function runs after every outbound request to handle errors
const handleBadResponses = (response, z, bundle) => {
  if (response.status === 401) {
    throw new z.errors.Error(
      'The API Token you supplied is incorrect or has been revoked',
      'AuthenticationError',
      response.status
    );
  }

  if (response.status === 403) {
    throw new z.errors.Error(
      'You do not have permission to access this resource',
      'ForbiddenError',
      response.status
    );
  }

  if (response.status === 429) {
    throw new z.errors.Error(
      'Rate limit exceeded. Wistia allows 600 requests per minute.',
      'RateLimitError',
      response.status
    );
  }

  return response;
};

// This function runs before every outbound request to add authentication
// Wistia uses Bearer token authentication
const includeApiKey = (request, z, bundle) => {
  if (bundle.authData && bundle.authData.apiKey) {
    request.headers = request.headers || {};
    request.headers.Authorization = `Bearer ${bundle.authData.apiKey}`;
  }

  return request;
};

module.exports = {
  befores: [includeApiKey],
  afters: [handleBadResponses],
};
