/**
 * Create an automation rule with integration template routing returns "Created" response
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

const params: v2.CaseManagementApiCreateCaseAutomationRuleRequest = {
  body: {
    data: {
      attributes: {
        action: {
          data: {
            templateId: "8c6a4d6e-3f2b-4c1a-9e7d-2b5f0a1c9d84",
          },
          type: "ROUTE_TO_INTEGRATION",
        },
        name: "Route critical work items to Jira",
        query: "priority:P1",
        state: "ENABLED",
        trigger: {
          data: {},
          type: "CASE_UPDATED",
        },
      },
      type: "rule",
    },
  },
  projectId: "project_id",
};

apiInstance
  .createCaseAutomationRule(params)
  .then((data: v2.AutomationRuleResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
