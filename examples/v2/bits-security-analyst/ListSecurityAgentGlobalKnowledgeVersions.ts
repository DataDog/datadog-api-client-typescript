/**
 * List global knowledge versions returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations[
  "v2.listSecurityAgentGlobalKnowledgeVersions"
] = true;
const apiInstance = new v2.BitsSecurityAnalystApi(configuration);

apiInstance
  .listSecurityAgentGlobalKnowledgeVersions()
  .then((data: v2.SecurityAgentGlobalKnowledgeVersionsResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
