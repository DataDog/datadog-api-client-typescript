/**
 * Create a case with insights returns "CREATED" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
const apiInstance = new v2.CaseManagementApi(configuration);

const params: v2.CaseManagementApiCreateCaseRequest = {
  body: {
    data: {
      attributes: {
        priority: "NOT_DEFINED",
        title: "Case with insights in 0cfbc5cbc676ee71",
        typeId: "00000000-0000-0000-0000-000000000001",
        insights: [
          {
            type: "SECURITY_SIGNAL",
            ref: "/security/signals?event=AQAAAYvzExampleSignalId",
            resourceId: "AQAAAYvzExampleSignalId",
          },
          {
            type: "ERROR_TRACKING",
            ref: "/error-tracking/issue/2841440d-e780-4fe2-96cd-6a8c1d194da5",
            resourceId: "2841440d-e780-4fe2-96cd-6a8c1d194da5",
          },
        ],
      },
      relationships: {
        project: {
          data: {
            id: "d4bbe1af-f36e-42f1-87c1-493ca35c320e",
            type: "project",
          },
        },
      },
      type: "case",
    },
  },
};

apiInstance
  .createCase(params)
  .then((data: v2.CaseResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
