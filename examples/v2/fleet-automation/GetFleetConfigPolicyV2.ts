/**
 * Get a configuration policy returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.getFleetConfigPolicyV2"] = true;
const apiInstance = new v2.FleetAutomationApi(configuration);

// there is a valid "fleet_config_policy" in the system
const FLEET_CONFIG_POLICY_ID = process.env.FLEET_CONFIG_POLICY_ID as string;

const params: v2.FleetAutomationApiGetFleetConfigPolicyV2Request = {
  id: FLEET_CONFIG_POLICY_ID,
};

apiInstance
  .getFleetConfigPolicyV2(params)
  .then((data: v2.FleetConfigPolicyV2Response) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
