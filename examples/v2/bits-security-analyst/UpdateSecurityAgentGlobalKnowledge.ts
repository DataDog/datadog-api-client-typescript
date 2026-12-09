/**
 * Update global knowledge returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateSecurityAgentGlobalKnowledge"] =
  true;
const apiInstance = new v2.BitsSecurityAnalystApi(configuration);

const params: v2.BitsSecurityAnalystApiUpdateSecurityAgentGlobalKnowledgeRequest =
  {
    body: {
      data: {
        attributes: {
          content: "Corporate VPN egress IPs are 198.51.100.0/24.",
        },
        type: "global_knowledge",
      },
    },
  };

apiInstance
  .updateSecurityAgentGlobalKnowledge(params)
  .then((data: v2.SecurityAgentGlobalKnowledgeResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
