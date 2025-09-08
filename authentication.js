const test = (z, bundle) =>
    z.request({
        url: 'http://34.227.215.210:8080/api/v1/authorization/ping',
    });

const authentication = {
    type: 'custom',
    fields: [
        {
            key: 'apiKey',
            label: 'API Key',
            required: true,
            type: 'string'
        }
    ],
    test: test,
}

export default authentication;