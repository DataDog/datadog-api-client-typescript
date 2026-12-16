/**
 * Update a situational knowledge entry returns "OK" response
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
configuration.unstableOperations["v2.updateSecurityAgentSituationalKnowledge"] =
  true;
const apiInstance = new v2.BitsSecurityAnalystApi(configuration);

// there is a valid "situational_knowledge" in the system
const SITUATIONAL_KNOWLEDGE_DATA_ID = process.env
  .SITUATIONAL_KNOWLEDGE_DATA_ID as string;

const params: v2.BitsSecurityAnalystApiUpdateSecurityAgentSituationalKnowledgeRequest =
  {
    body: {
      data: {
        id: SITUATIONAL_KNOWLEDGE_DATA_ID,
        type: "situational_knowledge",
        attributes: {
          title: "Example-Bits-Security-Analyst",
          content:
            "Large S3 reads from role backup-runner between 01:00 and 04:00 UTC are expected. Example-Bits-Security-Analyst",
          tags: ["service:backup"],
          status: "disabled",
        },
      },
    },
    knowledgeId: SITUATIONAL_KNOWLEDGE_DATA_ID,
  };

apiInstance
  .updateSecurityAgentSituationalKnowledge(params)
  .then((data: v2.SecurityAgentSituationalKnowledgeResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
