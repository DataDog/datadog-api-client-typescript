/**
 * Update AWS intake mapping ARN pattern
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

// there is a valid "aws_cloud_auth_intake_mapping_with_par" in the system
const AWS_CLOUD_AUTH_INTAKE_MAPPING_WITH_PAR_DATA_ID = process.env
  .AWS_CLOUD_AUTH_INTAKE_MAPPING_WITH_PAR_DATA_ID as string;

// there is an integrated AWS test account for WIF

const params: v2.CloudAuthenticationApiUpdateAWSCloudAuthIntakeMappingRequest =
  {
    body: {
      data: {
        type: "aws_cloud_auth_intake_mapping",
        attributes: {
          arnPattern:
            "arn:aws:sts::123456789012:assumed-role/DatadogAgent-updated-de20b7e944abfac3/*",
        },
      },
    },
    intakeMappingId: AWS_CLOUD_AUTH_INTAKE_MAPPING_WITH_PAR_DATA_ID,
  };

apiInstance
  .updateAWSCloudAuthIntakeMapping(params)
  .then((data: v2.AWSCloudAuthIntakeMappingResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
