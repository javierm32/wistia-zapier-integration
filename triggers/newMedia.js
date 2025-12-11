'use strict';

// Fetch new media (videos) from Wistia
// Sorted by creation date descending so newest appear first
const perform = async (z, bundle) => {
  const response = await z.request({
    url: 'https://api.wistia.com/v1/medias.json',
    params: {
      sort_by: 'created',
      sort_direction: 0, // 0 = descending (newest first)
      per_page: 100,
    },
  });

  return response.data;
};

module.exports = {
  key: 'new_media',
  noun: 'Media',

  display: {
    label: 'New Media',
    description: 'Triggers when a new video or media file is uploaded to Wistia.',
  },

  operation: {
    perform,

    // Sample data shown to users when setting up the Zap
    sample: {
      id: 123456,
      name: 'Sample Video',
      type: 'Video',
      created: '2025-01-15T10:30:00Z',
      updated: '2025-01-15T10:35:00Z',
      duration: 120.5,
      hashed_id: 'abc123xyz',
      description: 'A sample video description',
      progress: 1,
      status: 'ready',
      thumbnail: {
        url: 'https://embed-ssl.wistia.com/deliveries/sample.jpg',
        width: 1280,
        height: 720,
      },
    },

    // Output fields define what data is available in subsequent Zap steps
    outputFields: [
      { key: 'id', label: 'Media ID', type: 'integer' },
      { key: 'name', label: 'Name', type: 'string' },
      { key: 'type', label: 'Type', type: 'string' },
      { key: 'created', label: 'Created At', type: 'datetime' },
      { key: 'updated', label: 'Updated At', type: 'datetime' },
      { key: 'duration', label: 'Duration (seconds)', type: 'number' },
      { key: 'hashed_id', label: 'Hashed ID', type: 'string' },
      { key: 'description', label: 'Description', type: 'string' },
      { key: 'progress', label: 'Processing Progress', type: 'number' },
      { key: 'status', label: 'Status', type: 'string' },
      { key: 'thumbnail__url', label: 'Thumbnail URL', type: 'string' },
      { key: 'thumbnail__width', label: 'Thumbnail Width', type: 'integer' },
      { key: 'thumbnail__height', label: 'Thumbnail Height', type: 'integer' },
    ],
  },
};
