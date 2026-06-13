import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovTransportldApi implements ICredentialType {
        name = 'N8nDevApisetuGovTransportldApi';

        displayName = 'Apisetu Gov Transportld API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovTransportld/apisetu-gov-transportld.svg', dark: 'file:../nodes/ApisetuGovTransportld/apisetu-gov-transportld.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/transportld/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/transportld/v3',
                        description: 'The base URL of your Apisetu Gov Transportld API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
