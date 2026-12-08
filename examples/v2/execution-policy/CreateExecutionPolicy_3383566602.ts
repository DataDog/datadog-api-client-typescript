/**
 * Create an Azure execution policy with scope and account target returns "Created" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createExecutionPolicy"] = true;
const apiInstance = new v2.ExecutionPolicyApi(configuration);

const params: v2.ExecutionPolicyApiCreateExecutionPolicyRequest = {
  body: {
    data: {
      type: "execution_policy",
      attributes: {
        name: "Cassette Azure Execution Policy exampleexecutionpolicy",
        effect: "deny",
        actionPattern: {
          integration: "INTEGRATION_AZURE",
          actionFqns: ["com.datadoghq.azure.*"],
        },
        scope: {
          azure: {
            rules: [
              {
                targetSubscriptions: ["11111111-1111-1111-1111-111111111111"],
              },
            ],
          },
        },
        targets: [
          {
            name: "Test Azure account",
            agentTags: [
              "azure_client_id:33333333-3333-3333-3333-333333333333",
              "azure_tenant_id:22222222-2222-2222-2222-222222222222",
            ],
          },
        ],
      },
    },
  },
};

apiInstance
  .createExecutionPolicy(params)
  .then((data: v2.ExecutionPolicyResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
