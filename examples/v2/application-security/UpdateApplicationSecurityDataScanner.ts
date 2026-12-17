/**
 * Update an API data scanner returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateApplicationSecurityDataScanner"] =
  true;
const apiInstance = new v2.ApplicationSecurityApi(configuration);

const params: v2.ApplicationSecurityApiUpdateApplicationSecurityDataScannerRequest =
  {
    body: {
      data: {
        id: "2f2d5b2e-3f6a-4c8e-9a51-0b7d4c1e8f20",
        type: "application_security_data_scanner",
        attributes: {
          name: "My token scanner",
          description: "Finds API tokens in request and response parameters.",
          key: {
            operator: "match_regex",
            parameters: {
              regex: "(?i)token",
              list: ["api_token"],
              options: {
                caseSensitive: false,
                minLength: 8,
              },
            },
          },
          value: {
            operator: "match_regex",
            parameters: {
              regex: "(?i)token",
              list: ["api_token"],
              options: {
                caseSensitive: false,
                minLength: 8,
              },
            },
          },
          tags: {
            category: "credentials",
            type: "token",
          },
          isEnabled: false,
        },
      },
    },
    scannerId: "scanner_id",
  };

apiInstance
  .updateApplicationSecurityDataScanner(params)
  .then((data: v2.ApplicationSecurityDataScannerResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
