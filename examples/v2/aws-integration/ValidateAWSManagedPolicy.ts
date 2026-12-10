/**
 * Validate AWS managed policy returns "AWS managed policy validation result" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.validateAWSManagedPolicy"] = true;
const apiInstance = new v2.AWSIntegrationApi(configuration);

const params: v2.AWSIntegrationApiValidateAWSManagedPolicyRequest = {
  body: {
    data: {
      attributes: {
        accountId: "123456789012",
        managedPolicyName: "SecurityAudit",
      },
      type: "managed_policy_validation",
    },
  },
};

apiInstance
  .validateAWSManagedPolicy(params)
  .then((data: v2.AWSManagedPolicyValidationResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
