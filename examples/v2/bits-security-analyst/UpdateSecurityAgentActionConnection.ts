/**
 * Set an action connection binding returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateSecurityAgentActionConnection"] =
  true;
const apiInstance = new v2.BitsSecurityAnalystApi(configuration);

const params: v2.BitsSecurityAnalystApiUpdateSecurityAgentActionConnectionRequest =
  {
    body: {
      data: {
        attributes: {
          connectionId: "3f2504e0-4f89-11d3-9a0c-0305e82c3301",
        },
        type: "action_connection_binding",
      },
    },
    sourceId: "urlscan",
  };

apiInstance
  .updateSecurityAgentActionConnection(params)
  .then((data: v2.SecurityAgentActionConnectionResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
