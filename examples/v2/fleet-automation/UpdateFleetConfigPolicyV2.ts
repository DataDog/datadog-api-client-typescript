/**
 * Replace a configuration policy returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateFleetConfigPolicyV2"] = true;
const apiInstance = new v2.FleetAutomationApi(configuration);

// there is a valid "fleet_config_policy" in the system
const FLEET_CONFIG_POLICY_ID = process.env.FLEET_CONFIG_POLICY_ID as string;

const params: v2.FleetAutomationApiUpdateFleetConfigPolicyV2Request = {
  body: {
    data: {
      attributes: {
        configOperations: `[{"file_op":"merge-patch","file_path":"/datadog.yaml","patch":{"tags":["env:prod","updated:true"]}}]`,
        description: "Updated configuration policy",
        name: "Updated Example-Fleet-Automation policy",
        query: "env:prod AND service:example-fleet-automation",
        status: "inactive",
        tags: ["team:fleet", "updated:true"],
        version: 1,
      },
      id: FLEET_CONFIG_POLICY_ID,
      type: "config_policy",
    },
  },
  id: FLEET_CONFIG_POLICY_ID,
};

apiInstance
  .updateFleetConfigPolicyV2(params)
  .then((data: v2.FleetConfigPolicyV2WriteResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
