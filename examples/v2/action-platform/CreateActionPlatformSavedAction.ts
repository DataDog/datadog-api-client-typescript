/**
 * Create a saved action returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
const apiInstance = new v2.ActionPlatformApi(configuration);

const params: v2.ActionPlatformApiCreateActionPlatformSavedActionRequest = {
  body: {
    data: {
      attributes: {
        actionDisplayName: "HTTP request",
        actionFqn: "com.datadoghq.http.request",
        description: "example",
        name: "HTTP request",
        snippetData: {
          actionInputs: [
            {
              name: "url",
            },
          ],
          connectionId: "example",
        },
        visibility: "USER",
      },
      type: "snippets",
    },
  },
};

apiInstance
  .createActionPlatformSavedAction(params)
  .then((data: v2.ActionPlatformSavedActionResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
