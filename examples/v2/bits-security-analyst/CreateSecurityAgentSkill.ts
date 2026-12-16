/**
 * Create a skill returns "Created" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createSecurityAgentSkill"] = true;
const apiInstance = new v2.BitsSecurityAnalystApi(configuration);

const params: v2.BitsSecurityAnalystApiCreateSecurityAgentSkillRequest = {
  body: {
    data: {
      type: "skills",
      attributes: {
        name: "Example-Bits-Security-Analyst",
        content:
          "1. Check the user's recent VPN logins.\n2. Ask the user to confirm the login. Example-Bits-Security-Analyst",
        tags: ["source:okta"],
        status: "disabled",
      },
    },
  },
};

apiInstance
  .createSecurityAgentSkill(params)
  .then((data: v2.SecurityAgentSkillResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
