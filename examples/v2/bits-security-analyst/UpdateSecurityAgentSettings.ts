/**
 * Update the Bits Security Analyst settings returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
const apiInstance = new v2.BitsSecurityAnalystApi(configuration);

const params: v2.BitsSecurityAnalystApiUpdateSecurityAgentSettingsRequest = {
  body: {
    data: {
      type: "settings",
      attributes: {
        minimumSeverity: "medium",
        queryFilter: "source:cloudtrail",
      },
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
