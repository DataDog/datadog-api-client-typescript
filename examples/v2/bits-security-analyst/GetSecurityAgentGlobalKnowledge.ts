/**
 * Get the global knowledge returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.getSecurityAgentGlobalKnowledge"] = true;
configuration.unstableOperations["v2.updateSecurityAgentGlobalKnowledge"] =
  true;
const apiInstance = new v2.BitsSecurityAnalystApi(configuration);

apiInstance
  .getSecurityAgentGlobalKnowledge()
  .then((data: v2.SecurityAgentGlobalKnowledgeResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
