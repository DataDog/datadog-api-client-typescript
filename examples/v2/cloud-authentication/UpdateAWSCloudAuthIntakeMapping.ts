/**
 * Update an AWS cloud authentication intake mapping returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateAWSCloudAuthIntakeMapping"] = true;
const apiInstance = new v2.CloudAuthenticationApi(configuration);

const params: v2.CloudAuthenticationApiUpdateAWSCloudAuthIntakeMappingRequest =
  {
    body: {
      data: {
        id: "c5c758c6-18c2-4484-ae3f-46b84128404a",
        type: "aws_cloud_auth_intake_mapping",
        attributes: {
          arnPattern:
            "arn:aws:sts::123456789012:assumed-role/DatadogAgentRole/*",
          capabilities: ["par_enrollment", "remote_config"],
        },
      },
    },
    intakeMappingId: "intake_mapping_id",
  };

apiInstance
  .updateAWSCloudAuthIntakeMapping(params)
  .then((data: v2.AWSCloudAuthIntakeMappingResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
