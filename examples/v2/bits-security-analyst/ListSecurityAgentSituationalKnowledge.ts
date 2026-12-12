/**
 * List situational knowledge returns "OK" response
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
configuration.unstableOperations["v2.listSecurityAgentSituationalKnowledge"] =
  true;
const apiInstance = new v2.BitsSecurityAnalystApi(configuration);

// there is a valid "situational_knowledge" in the system
const SITUATIONAL_KNOWLEDGE_DATA_ID = process.env
  .SITUATIONAL_KNOWLEDGE_DATA_ID as string;

const params: v2.BitsSecurityAnalystApiListSecurityAgentSituationalKnowledgeRequest =
  {
    filterId: [SITUATIONAL_KNOWLEDGE_DATA_ID],
  };

apiInstance
  .listSecurityAgentSituationalKnowledge(params)
  .then((data: v2.SecurityAgentSituationalKnowledgeListResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
