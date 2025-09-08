export const getContact = {
    key: 'contact',
    noun: 'Get Contact',

    display: {
        label: 'Get Contact',
        description: 'Gets a Contact by ID'
    },

    operation: {
        inputFields: [
            {
                key: 'contact-id',
                required: true,
                type: 'string',
                label: 'Contact ID'
            }
        ],

        perform: async (z, bundle) => {
            const response = await z.request({
                method: 'GET',
                url: `http://34.227.215.210:8080/api/v1/contacts/${bundle.inputData['contact-id']}`
            });

            return [response.data.contact];
        },

        sample: {
            id: 1,
            name: 'Test'
        },

        outputFields: [
            {
                key: 'id',
                label: 'Contact ID'
            },
            {
                key: 'name',
                label: 'Contact Name'
            }
        ]
    }
};
