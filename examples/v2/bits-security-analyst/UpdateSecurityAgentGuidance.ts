/**
 * Update guidance returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateSecurityAgentGuidance"] = true;
const apiInstance = new v2.BitsSecurityAnalystApi(configuration);

const params: v2.BitsSecurityAnalystApiUpdateSecurityAgentGuidanceRequest = {
  body: {
    data: {
      attributes: {
        content:
          "1. Check approved travel tickets. 2. Verify MFA method and device posture.",
        expectedVersion: 1,
        name: "Okta impossible travel triage",
        status: "enabled",
        tags: ["source:okta"],
      },
      type: "guidance",
    },
  },
  guidanceId: "guidance_id",
};

apiInstance
  .updateSecurityAgentGuidance(params)
  .then((data: v2.SecurityAgentGuidanceResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
