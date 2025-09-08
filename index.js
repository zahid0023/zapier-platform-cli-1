import packageJson from './package.json' with { type: 'json' };
import zapier from 'zapier-platform-core';
import object from './creates/component.js';
import createContact from './creates/contact.js';
import { handleBadResponses, includeApiKey } from './middleware.js';
import authentication from './authentication.js';
import { getContact } from './searches/contact.js';
import updateContact from './updates/contact.js';

const App = {
  // This is just shorthand to reference the installed dependencies you have.
  // Zapier will need to know these before we can upload.
  version: packageJson.version,
  platformVersion: zapier.version,
  authentication,

  beforeRequest: [
    includeApiKey,   // runs before every outbound request
  ],

  afterResponse: [
    handleBadResponses, // runs after every response
  ],

  // If you want your trigger to show up, you better include it here!
  triggers: {},

  // If you want your searches to show up, you better include it here!
  searches: {
    [getContact.key]: getContact
  },

  // If you want your creates to show up, you better include it here!
  creates: {
    [object.key]: object,
    [createContact.key]: createContact,
    [updateContact.key]: updateContact,
  },

  resources: {},
};

export default App;
