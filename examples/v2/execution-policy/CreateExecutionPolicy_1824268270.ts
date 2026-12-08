/**
 * Create an AWS execution policy with scope and account target returns "Created" response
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
        name: "Cassette AWS Execution Policy exampleexecutionpolicy",
        effect: "deny",
        actionPattern: {
          integration: "INTEGRATION_AWS",
          actionFqns: ["com.datadoghq.aws.s3.listS3Buckets"],
        },
        scope: {
          aws: {
            rules: [
              {
                targetRegions: ["us-east-1"],
              },
            ],
          },
        },
        targets: [
          {
            name: "Test AWS account",
            agentTags: [
              "aws_integration_id:34d69378-e778-4bfc-a513-4c8b49ca2676",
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
