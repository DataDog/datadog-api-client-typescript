/**
 * Update the global knowledge returns "OK" response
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
          content:
            "Production runs in AWS us-east-1. The security team is on call in the sec-oncall Slack channel.",
        },
        type: "bits-ai-analyst-global-knowledge",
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
