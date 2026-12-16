/**
 * List configuration policies returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.listFleetConfigPoliciesV2"] = true;
const apiInstance = new v2.FleetAutomationApi(configuration);

apiInstance
  .listFleetConfigPoliciesV2()
  .then((data: v2.FleetConfigPoliciesV2Response) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
