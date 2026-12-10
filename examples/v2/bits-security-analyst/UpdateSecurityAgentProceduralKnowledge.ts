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
configuration.unstableOperations["v2.updateSecurityAgentProceduralKnowledge"] =
  true;
const apiInstance = new v2.BitsSecurityAnalystApi(configuration);

const params: v2.BitsSecurityAnalystApiUpdateSecurityAgentProceduralKnowledgeRequest =
  {
    body: {
      data: {
        attributes: {
          content:
            "1. Check the user's recent VPN logins.\n2. Ask the user to confirm the login.",
          name: "Triage impossible travel",
          status: "enabled",
          tags: ["source:okta"],
        },
        type: "bits-ai-analyst-procedural-knowledge",
      },
    },
    knowledgeId: "knowledge_id",
  };

apiInstance
  .updateSecurityAgentProceduralKnowledge(params)
  .then((data: v2.SecurityAgentProceduralKnowledgeResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
