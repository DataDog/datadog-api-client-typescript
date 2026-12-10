/**
 * Delete a procedural knowledge entry returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.deleteSecurityAgentProceduralKnowledge"] =
  true;
const apiInstance = new v2.BitsSecurityAnalystApi(configuration);

const params: v2.BitsSecurityAnalystApiDeleteSecurityAgentProceduralKnowledgeRequest =
  {
    knowledgeId: "knowledge_id",
  };

apiInstance
  .deleteSecurityAgentProceduralKnowledge(params)
  .then((data: v2.SecurityAgentProceduralKnowledgeResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
