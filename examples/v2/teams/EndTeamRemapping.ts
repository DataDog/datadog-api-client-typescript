/**
 * End a team remapping returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.endTeamRemapping"] = true;
const apiInstance = new v2.TeamsApi(configuration);

const params: v2.TeamsApiEndTeamRemappingRequest = {
  remappingId: "11111111-1111-1111-1111-111111111111",
};

apiInstance
  .endTeamRemapping(params)
  .then((data: v2.TeamRemappingEndResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
