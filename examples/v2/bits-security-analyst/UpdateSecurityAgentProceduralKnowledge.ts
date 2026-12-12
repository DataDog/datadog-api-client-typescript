/**
 * Update a procedural knowledge entry returns "OK" response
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
configuration.unstableOperations["v2.updateSecurityAgentProceduralKnowledge"] =
  true;
const apiInstance = new v2.BitsSecurityAnalystApi(configuration);

// there is a valid "procedural_knowledge" in the system
const PROCEDURAL_KNOWLEDGE_DATA_ATTRIBUTES_NAME = process.env
  .PROCEDURAL_KNOWLEDGE_DATA_ATTRIBUTES_NAME as string;
const PROCEDURAL_KNOWLEDGE_DATA_ID = process.env
  .PROCEDURAL_KNOWLEDGE_DATA_ID as string;

const params: v2.BitsSecurityAnalystApiUpdateSecurityAgentProceduralKnowledgeRequest =
  {
    body: {
      data: {
        id: PROCEDURAL_KNOWLEDGE_DATA_ID,
        type: "procedural_knowledge",
        attributes: {
          name: PROCEDURAL_KNOWLEDGE_DATA_ATTRIBUTES_NAME,
          content:
            "1. Check the user's recent VPN logins.\n2. Check the device posture.\n3. Ask the user to confirm the login. Example-Bits-Security-Analyst",
          tags: ["source:okta"],
          status: "disabled",
        },
      },
    },
    knowledgeId: PROCEDURAL_KNOWLEDGE_DATA_ID,
  };

apiInstance
  .updateSecurityAgentProceduralKnowledge(params)
  .then((data: v2.SecurityAgentProceduralKnowledgeResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
