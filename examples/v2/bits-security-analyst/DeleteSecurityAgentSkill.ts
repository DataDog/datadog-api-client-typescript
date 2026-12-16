/**
 * Delete a skill returns "No Content" response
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
configuration.unstableOperations["v2.deleteSecurityAgentSkill"] = true;
const apiInstance = new v2.BitsSecurityAnalystApi(configuration);

// there is a valid "skill" in the system
const SKILL_DATA_ID = process.env.SKILL_DATA_ID as string;

const params: v2.BitsSecurityAnalystApiDeleteSecurityAgentSkillRequest = {
  knowledgeId: SKILL_DATA_ID,
};

apiInstance
  .deleteSecurityAgentSkill(params)
  .then((data: any) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
