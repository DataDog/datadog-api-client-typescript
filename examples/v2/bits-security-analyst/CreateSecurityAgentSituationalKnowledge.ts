/**
 * Create a situational knowledge entry returns "Created" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createSecurityAgentSituationalKnowledge"] =
  true;
const apiInstance = new v2.BitsSecurityAnalystApi(configuration);

const params: v2.BitsSecurityAnalystApiCreateSecurityAgentSituationalKnowledgeRequest =
  {
    body: {
      data: {
        type: "situational_knowledge",
        attributes: {
          title: "Example-Bits-Security-Analyst",
          content:
            "Large S3 reads from role backup-runner between 01:00 and 03:00 UTC are expected. Example-Bits-Security-Analyst",
          tags: ["service:backup"],
          status: "disabled",
        },
      },
    },
  };

apiInstance
  .createSecurityAgentSituationalKnowledge(params)
  .then((data: v2.SecurityAgentSituationalKnowledgeResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
