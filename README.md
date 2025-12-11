# Wistia Zapier Integration

A Zapier integration for the Wistia video hosting platform that allows users to automate workflows involving their video content.

## API Overview

[Wistia](https://wistia.com) is a video hosting platform designed for businesses. Their Data API allows programmatic access to manage videos, projects, and account information.

### API Details
- **Base URL**: `https://api.wistia.com/v1/`
- **Authentication**: Bearer Token via `Authorization` header
- **Rate Limit**: 600 requests per minute
- **Response Format**: JSON

## Supported Use Cases

### Trigger: New Media
Triggers when a new video or media file is uploaded to Wistia. This enables workflows like:
- Automatically notify a Slack channel when a new video is uploaded
- Add new video details to a spreadsheet or database
- Send an email notification when content is ready

**Output fields available**:
- Media ID, Name, Type
- Created/Updated timestamps
- Duration, Status
- Hashed ID (for embedding)
- Thumbnail URL and dimensions

### Action: Create Project
Creates a new project (folder) in Wistia to organize media. Use cases include:
- Automatically create a project for each new client
- Organize videos by date or campaign
- Set up project structures from other tools

**Input fields**:
- `name` (required): The project name
- `adminEmail` (optional): Email to assign as project admin

## Setup Instructions

### Prerequisites
1. A Wistia account (free tier available)
2. A Zapier account
3. Node.js 18+ installed
4. Zapier CLI installed (`npm install -g zapier-platform-cli`)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd wistia-zapier-integration

# Install dependencies
npm install

# Register the app (first time only)
zapier register "Wistia Integration"

# Push to Zapier
zapier push
```

### Getting Your Wistia API Token
1. Log in to your Wistia account
2. Go to **Account Settings** > **API Access**
3. Click **Generate API Token**
4. Copy the token immediately (it won't be shown again)

**Note**: Only account owners can access the API settings page.

## Tradeoffs

1. **Polling vs Webhooks**: This integration uses polling (checking for new items periodically) rather than webhooks because Wistia's webhook support is limited. This means there may be a slight delay between when a video is uploaded and when the Zap triggers.

2. **Minimal Fields**: The Create Project action only includes the essential fields (`name` and `adminEmail`). Additional fields like `publicSharingEnabled` were omitted to keep the action simple and focused.

3. **No Video Upload Action**: While Wistia supports video uploads via API, implementing this as a Zapier action would be complex due to file handling requirements. The focus was on simpler, more common use cases.

## Assumptions

1. Users have an active Wistia account with API access enabled
2. The API token has sufficient permissions for the operations being performed
3. Users understand that polling-based triggers have inherent delays
4. The integration is intended for accounts with moderate video volumes (the trigger fetches up to 100 recent videos)

## AI Tools Used

This integration was developed with assistance from **Claude Code** (Anthropic's AI coding assistant).

### How AI Was Applied
- **Code Generation**: Generated the JavaScript structure for triggers, actions, and authentication
- **API Research**: Helped understand Wistia API documentation and Zapier platform requirements
- **Debugging**: Assisted with configuration and Zapier schema validation
- **Documentation**: Created this README and inline code comments

### Example Prompts Used

1. **Initial Setup**:
   > "Create a Zapier integration for Wistia using JavaScript. I need at least one trigger and one action that will pass zapier validate."

2. **Authentication**:
   > "Configure custom authentication for Wistia API using Bearer token. The test endpoint should be /account.json"

3. **Project Structure**:
   > "Generate the trigger for new media and action for creating projects based on the Wistia API documentation"

## Project Structure

```
wistia-zapier-integration/
├── index.js              # Main app entry point
├── authentication.js     # API key authentication config
├── middleware.js         # Request/response middleware
├── triggers/
│   └── newMedia.js       # New Media trigger
├── creates/
│   └── createProject.js  # Create Project action
├── test/
│   └── authentication.test.js
├── package.json
└── README.md
```

## Commands Reference

```bash
# Validate the integration
zapier validate

# Run tests
npm test

# Push to Zapier
zapier push

# View logs
zapier logs

# Test authentication
zapier test
```

## License

MIT
