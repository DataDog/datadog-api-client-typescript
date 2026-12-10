/**
 * Update Bits Security Analyst settings returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateSecurityAgentSettings"] = true;
const apiInstance = new v2.BitsSecurityAnalystApi(configuration);

const params: v2.BitsSecurityAnalystApiUpdateSecurityAgentSettingsRequest = {
  body: {
    data: {
      attributes: {
        activated: true,
        benignNoiseThreshold: 30,
        filterQuery: "env:prod",
        groupingSettings: {
          strategies: [
            {
              onMatch: {
                action: "dedupe",
              },
              strategyId: "strat-abc-123",
            },
          ],
          version: 1,
        },
        isStandalone: false,
        minFilteredPct: 5,
        minSeverity: 2,
      },
      type: "security_agent_settings",
    },
  },
};

apiInstance
  .updateSecurityAgentSettings(params)
  .then((data: v2.SecurityAgentSettingsResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
