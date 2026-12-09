/**
 * Create guidance returns "Created" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createSecurityAgentGuidance"] = true;
const apiInstance = new v2.BitsSecurityAnalystApi(configuration);

const params: v2.BitsSecurityAnalystApiCreateSecurityAgentGuidanceRequest = {
  body: {
    data: {
      attributes: {
        content:
          "1. Check whether the user has an approved travel ticket. 2. Verify MFA method and device posture.",
        name: "Okta impossible travel triage",
        status: "enabled",
        tags: ["source:okta"],
      },
      type: "guidance",
    },
  },
};

apiInstance
  .createSecurityAgentGuidance(params)
  .then((data: v2.SecurityAgentGuidanceResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
