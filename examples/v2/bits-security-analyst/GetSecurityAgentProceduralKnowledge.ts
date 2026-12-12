/**
 * Get a procedural knowledge entry returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createSecurityAgentProceduralKnowledge"] =
  true;
configuration.unstableOperations["v2.getSecurityAgentProceduralKnowledge"] =
  true;
const apiInstance = new v2.BitsSecurityAnalystApi(configuration);

// there is a valid "procedural_knowledge" in the system
const PROCEDURAL_KNOWLEDGE_DATA_ID = process.env
  .PROCEDURAL_KNOWLEDGE_DATA_ID as string;

const params: v2.BitsSecurityAnalystApiGetSecurityAgentProceduralKnowledgeRequest =
  {
    knowledgeId: PROCEDURAL_KNOWLEDGE_DATA_ID,
  };

apiInstance
  .getSecurityAgentProceduralKnowledge(params)
  .then((data: v2.SecurityAgentProceduralKnowledgeResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
