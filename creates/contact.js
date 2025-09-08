const createContact = {

    key: 'createContact',
    noun: 'Contact Create',

    display: {
        label: 'Create Contact',
        description: 'Creates a new Contact, probably with input from previous steps.'
    },

    operation: {
        inputFields: [
            { key: "first_name", required: false, type: "string", label: "First Name" },
            { key: "last_name", required: false, type: "string", label: "Last Name" },
            { key: "name", required: false, type: "string", label: "Full Name" },
            { key: "email", required: false, type: "string", label: "Email Address" },
            { key: "location_id", required: true, type: "string", label: "Location ID" },
            { key: "gender", required: false, type: "string", label: "Gender" },
            { key: "phone", required: false, type: "string", label: "Phone Number" },
            { key: "address1", required: false, type: "string", label: "Address Line 1" },
            { key: "city", required: false, type: "string", label: "City" },
            { key: "state", required: false, type: "string", label: "State" },
            { key: "postal_code", required: false, type: "string", label: "Postal Code" },
            { key: "website", required: false, type: "string", label: "Website" },
            { key: "timezone", required: false, type: "string", label: "Timezone" },
            { key: "dnd", required: false, type: "boolean", label: "Do Not Disturb" },

            // DND Settings (nested objects – flatten keys)
            { key: "dnd_settings.call.status", required: false, type: "string", label: "DND - Call Status" },
            { key: "dnd_settings.call.message", required: false, type: "string", label: "DND - Call Message" },
            { key: "dnd_settings.call.code", required: false, type: "string", label: "DND - Call Code" },

            { key: "dnd_settings.email.status", required: false, type: "string", label: "DND - Email Status" },
            { key: "dnd_settings.email.message", required: false, type: "string", label: "DND - Email Message" },
            { key: "dnd_settings.email.code", required: false, type: "string", label: "DND - Email Code" },

            { key: "dnd_settings.sms.status", required: false, type: "string", label: "DND - SMS Status" },
            { key: "dnd_settings.sms.message", required: false, type: "string", label: "DND - SMS Message" },
            { key: "dnd_settings.sms.code", required: false, type: "string", label: "DND - SMS Code" },

            { key: "dnd_settings.whats_app.status", required: false, type: "string", label: "DND - WhatsApp Status" },
            { key: "dnd_settings.whats_app.message", required: false, type: "string", label: "DND - WhatsApp Message" },
            { key: "dnd_settings.whats_app.code", required: false, type: "string", label: "DND - WhatsApp Code" },

            { key: "dnd_settings.gmb.status", required: false, type: "string", label: "DND - GMB Status" },
            { key: "dnd_settings.gmb.message", required: false, type: "string", label: "DND - GMB Message" },
            { key: "dnd_settings.gmb.code", required: false, type: "string", label: "DND - GMB Code" },

            { key: "dnd_settings.fb.status", required: false, type: "string", label: "DND - Facebook Status" },
            { key: "dnd_settings.fb.message", required: false, type: "string", label: "DND - Facebook Message" },
            { key: "dnd_settings.fb.code", required: false, type: "string", label: "DND - Facebook Code" },

            // Inbound DND Settings
            { key: "inbound_dnd_settings.all.status", required: false, type: "string", label: "Inbound DND - All Status" },
            { key: "inbound_dnd_settings.all.message", required: false, type: "string", label: "Inbound DND - All Message" },

            // Tags
            { key: "tags[]", required: false, type: "string", label: "Tags (comma separated)" },

            // Custom Fields
            { key: "custom_fields[].id", required: false, type: "string", label: "Custom Field ID" },
            { key: "custom_fields[].key", required: false, type: "string", label: "Custom Field Key" },
            { key: "custom_fields[].field_value", required: false, type: "string", label: "Custom Field Value" },

            { key: "source", required: false, type: "string", label: "Source" },
            { key: "country", required: false, type: "string", label: "Country" },
            { key: "company_name", required: false, type: "string", label: "Company Name" },
            { key: "assigned_to", required: false, type: "string", label: "Assigned To" }
        ],
        perform: async (z, bundle) => {
            const buildObject = (fields) => {
                const obj = {};
                for (const [key, value] of Object.entries(fields)) {
                    if (value !== undefined && value !== null && value !== '') {
                        obj[key] = value;
                    }
                }
                return obj;
            };

            // Main contact fields
            const body = buildObject({
                first_name: bundle.inputData.first_name,
                last_name: bundle.inputData.last_name,
                name: bundle.inputData.name,
                email: bundle.inputData.email,
                location_id: bundle.inputData.location_id, // required
                gender: bundle.inputData.gender,
                phone: bundle.inputData.phone,
                address1: bundle.inputData.address1,
                city: bundle.inputData.city,
                state: bundle.inputData.state,
                postal_code: bundle.inputData.postal_code,
                website: bundle.inputData.website,
                timezone: bundle.inputData.timezone,
                dnd: bundle.inputData.dnd,
                source: bundle.inputData.source,
                country: bundle.inputData.country,
                company_name: bundle.inputData.company_name,
                assigned_to: bundle.inputData.assigned_to
            });

            // DND settings
            const dnd_settings = {};
            const dndKeys = ["call", "email", "sms", "whats_app", "gmb", "fb"];
            for (const type of dndKeys) {
                const section = buildObject({
                    status: bundle.inputData[`dnd_settings.${type}.status`],
                    message: bundle.inputData[`dnd_settings.${type}.message`],
                    code: bundle.inputData[`dnd_settings.${type}.code`],
                });
                if (Object.keys(section).length) dnd_settings[type] = section;
            }
            if (Object.keys(dnd_settings).length) body.dnd_settings = dnd_settings;

            // Inbound DND
            const inboundAll = buildObject({
                status: bundle.inputData["inbound_dnd_settings.all.status"],
                message: bundle.inputData["inbound_dnd_settings.all.message"],
            });
            if (Object.keys(inboundAll).length) {
                body.inbound_dnd_settings = { all: inboundAll };
            }

            // Tags
            if (bundle.inputData["tags[]"]) {
                body.tags = bundle.inputData["tags[]"].split(",").map(tag => tag.trim());
            }

            // Custom fields
            if (bundle.inputData["custom_fields[]"]) {
                try {
                    body.custom_fields = JSON.parse(bundle.inputData["custom_fields[]"]);
                } catch (e) {
                    throw new z.errors.HaltedError("Invalid JSON for custom_fields[]");
                }
            }
            const response = await z.request({
                url: 'http://34.227.215.210:8080/api/v1/contacts',
                method: 'POST',
                json: body,
            });

            return response.json;
        },

        // In cases where Zapier needs to show an example record to the user, but we are unable to get a live example
        // from the API, Zapier will fallback to this hard-coded sample. It should reflect the data structure of
        // returned records, and have obvious placeholder values that we can show to any user.
        sample: {
            id: 1,
            name: 'Test'
        },

        // If fields are custom to each user (like spreadsheet columns), `outputFields` can create human labels
        // For a more complete example of using dynamic fields see
        // https://github.com/zapier/zapier-platform/tree/main/packages/cli#customdynamic-fields
        // Alternatively, a static field definition can be provided, to specify labels for the fields
        outputFields: [
            // these are placeholders to match the example `perform` above
            // {key: 'id', label: 'Person ID'},
            // {key: 'name', label: 'Person Name'}
        ]
    }
};

export default createContact;
