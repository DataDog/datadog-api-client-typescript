/**
 * Update situational knowledge returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateSecurityAgentSituationalKnowledge"] =
  true;
const apiInstance = new v2.BitsSecurityAnalystApi(configuration);

const params: v2.BitsSecurityAnalystApiUpdateSecurityAgentSituationalKnowledgeRequest =
  {
    body: {
      data: {
        attributes: {
          applicableDatasource: "aws_cloudtrail",
          content:
            "Security team is running an authorized scan from 203.0.113.10 through next Monday.",
          expectedVersion: 1,
          expiresAt: new Date(2026, 12, 31, 23, 59, 59, 0),
          status: "enabled",
          tags: ["source:cloudtrail"],
          title: "Planned penetration test",
        },
        type: "situational_knowledge",
      },
    },
    knowledgeId: "knowledge_id",
  };

apiInstance
  .updateSecurityAgentSituationalKnowledge(params)
  .then((data: v2.SecurityAgentSituationalKnowledgeResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
