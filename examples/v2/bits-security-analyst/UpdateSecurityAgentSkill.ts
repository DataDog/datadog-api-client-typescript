/**
 * Update a skill returns "OK" response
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
configuration.unstableOperations["v2.updateSecurityAgentSkill"] = true;
const apiInstance = new v2.BitsSecurityAnalystApi(configuration);

// there is a valid "skill" in the system
const SKILL_DATA_ATTRIBUTES_NAME = process.env
  .SKILL_DATA_ATTRIBUTES_NAME as string;
const SKILL_DATA_ID = process.env.SKILL_DATA_ID as string;

const params: v2.BitsSecurityAnalystApiUpdateSecurityAgentSkillRequest = {
  body: {
    data: {
      id: SKILL_DATA_ID,
      type: "skills",
      attributes: {
        name: SKILL_DATA_ATTRIBUTES_NAME,
        content:
          "1. Check the user's recent VPN logins.\n2. Check the device posture.\n3. Ask the user to confirm the login. Example-Bits-Security-Analyst",
        tags: ["source:okta"],
        status: "disabled",
      },
    },
  },
  knowledgeId: SKILL_DATA_ID,
};

apiInstance
  .updateSecurityAgentSkill(params)
  .then((data: v2.SecurityAgentSkillResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
