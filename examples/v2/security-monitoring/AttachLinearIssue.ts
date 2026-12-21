/**
 * Attach security findings to a Linear issue returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
const apiInstance = new v2.SecurityMonitoringApi(configuration);

const params: v2.SecurityMonitoringApiAttachLinearIssueRequest = {
  body: {
    data: {
      attributes: {
        linearIssueUrl: "https://linear.app/your-workspace/issue/ENG-123",
      },
      relationships: {
        findings: {
          data: [
            {
              id: "ZGVmLTAwcC1pZXJ-aS0wZjhjNjMyZDNmMzRlZTgzNw==",
              type: "findings",
            },
          ],
        },
        integrationTemplate: {
          data: {
            id: "3f2a1b0c-8d7e-4f6a-9b5c-2d1e0f9a8b7c",
            type: "integration_templates",
          },
        },
        project: {
          data: {
            id: "aeadc05e-98a8-11ec-ac2c-da7ad0900001",
            type: "projects",
          },
        },
      },
      type: "linear_issues",
    },
  },
};

apiInstance
  .attachLinearIssue(params)
  .then((data: v2.FindingCaseResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
