'use strict';

// Create a new project (folder) in Wistia
const perform = async (z, bundle) => {
  const response = await z.request({
    method: 'POST',
    url: 'https://api.wistia.com/v1/projects.json',
    body: {
      name: bundle.inputData.name,
      adminEmail: bundle.inputData.adminEmail,
    },
  });

  return response.data;
};

module.exports = {
  key: 'create_project',
  noun: 'Project',

  display: {
    label: 'Create Project',
    description: 'Creates a new project (folder) in Wistia to organize your media.',
  },

  operation: {
    // Input fields that users fill in when setting up the Zap
    inputFields: [
      {
        key: 'name',
        label: 'Project Name',
        type: 'string',
        required: true,
        helpText: 'The name for the new project (folder)',
      },
      {
        key: 'adminEmail',
        label: 'Admin Email',
        type: 'string',
        required: false,
        helpText:
          'Optional: Email address of the person to set as the project admin. They will receive an email notification.',
      },
    ],

    perform,

    // Sample data shown to users when setting up the Zap
    sample: {
      id: 789012,
      name: 'Marketing Videos',
      hashed_id: 'proj123abc',
      created: '2025-01-15T10:30:00Z',
      updated: '2025-01-15T10:30:00Z',
      mediaCount: 0,
      description: '',
    },

    // Output fields define what data is available in subsequent Zap steps
    outputFields: [
      { key: 'id', label: 'Project ID', type: 'integer' },
      { key: 'name', label: 'Name', type: 'string' },
      { key: 'hashed_id', label: 'Hashed ID', type: 'string' },
      { key: 'created', label: 'Created At', type: 'datetime' },
      { key: 'updated', label: 'Updated At', type: 'datetime' },
      { key: 'mediaCount', label: 'Media Count', type: 'integer' },
      { key: 'description', label: 'Description', type: 'string' },
    ],
  },
};
