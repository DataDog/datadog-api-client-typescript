/**
 * Get Entity Risk Contributors returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.getEntityRiskContributors"] = true;
const apiInstance = new v2.EntityRiskScoresApi(configuration);

const params: v2.EntityRiskScoresApiGetEntityRiskContributorsRequest = {
  entityId: "arn:aws:iam::123456789012:user/john.doe",
};

apiInstance
  .getEntityRiskContributors(params)
  .then((data: v2.EntityRiskContributorsResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
