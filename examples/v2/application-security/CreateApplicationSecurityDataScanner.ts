/**
 * Create an API data scanner returns "Created" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createApplicationSecurityDataScanner"] =
  true;
const apiInstance = new v2.ApplicationSecurityApi(configuration);

const params: v2.ApplicationSecurityApiCreateApplicationSecurityDataScannerRequest =
  {
    body: {
      data: {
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
        },
      },
    },
  };

apiInstance
  .createApplicationSecurityDataScanner(params)
  .then((data: v2.ApplicationSecurityDataScannerResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
