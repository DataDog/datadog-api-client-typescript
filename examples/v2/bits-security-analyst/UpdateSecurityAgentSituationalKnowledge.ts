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
configuration.unstableOperations["v2.updateSecurityAgentSituationalKnowledge"] =
  true;
const apiInstance = new v2.BitsSecurityAnalystApi(configuration);

const params: v2.BitsSecurityAnalystApiUpdateSecurityAgentSituationalKnowledgeRequest =
  {
    body: {
      data: {
        attributes: {
          applicableDatasource: "cloudtrail",
          approve: false,
          content:
            "The backup-runner service account logs in from 10.0.0.0/8 every night at 02:00 UTC.",
          expectedVersion: 2,
          expirationTime: new Date(2027, 1, 1, 0, 0, 0, 0),
          knowledgeSourceId: "run-42",
          status: "enabled",
          tags: ["service:backup-runner"],
          title: "Nightly backup job",
        },
        type: "bits-ai-analyst-situational-knowledge",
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
