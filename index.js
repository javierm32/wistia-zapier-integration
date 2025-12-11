'use strict';

const authentication = require('./authentication');
const { befores, afters } = require('./middleware');
const newMedia = require('./triggers/newMedia');
const createProject = require('./creates/createProject');

module.exports = {
  // This is just shorthand to reference the installed dependencies you have.
  // Zapier will need to know these before we can upload.
  version: require('./package.json').version,
  platformVersion: require('zapier-platform-core').version,

  authentication,

  beforeRequest: [...befores],
  afterResponse: [...afters],

  // Triggers - events that start a Zap
  triggers: {
    [newMedia.key]: newMedia,
  },

  // Searches - find existing records
  searches: {},

  // Creates (Actions) - create new records
  creates: {
    [createProject.key]: createProject,
  },

  resources: {},
};
