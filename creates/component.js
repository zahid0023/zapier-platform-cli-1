const object = {

  key: 'object',
  noun: 'Object',

  display: {
    label: 'Create Object',
    description: 'Creates a new object, probably with input from previous steps.'
  },

  operation: {
    inputFields: [
      { key: 'name', required: true, label: 'Product Name', type: 'string' },
      { key: 'year', required: false, type: 'integer', helpText: 'Manufacturing year' },
      { key: 'price', required: false, type: 'number', helpText: 'Price in USD' },
      { key: 'cpu_model', required: false, label: 'CPU Model', type: 'string' },
      { key: 'hard_disk_size', required: false, label: 'Hard Disk Size', type: 'string' }
    ],
    perform: (z, bundle) => {
      const promise = z.request({
        url: 'https://api.restful-api.dev/objects',
        method: 'POST',
        body: {
          name: bundle.inputData.name,
          data: {
            year: bundle.inputData.year,
            price: bundle.inputData.price,
            'CPU model': bundle.inputData.cpu_model,
            'Hard disk size': bundle.inputData.hard_disk_size
          }
        },
        headers: {
          'Content-Type': 'application/json'
        }
      });

      return promise.then((response) => JSON.parse(response.content));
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

export default object;
