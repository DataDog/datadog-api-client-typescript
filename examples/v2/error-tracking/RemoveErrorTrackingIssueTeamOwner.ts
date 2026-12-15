/**
 * Remove a team owner from an issue returns "No Content" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.addErrorTrackingIssueTeamOwner"] = true;
configuration.unstableOperations["v2.removeErrorTrackingIssueTeamOwner"] = true;
const apiInstance = new v2.ErrorTrackingApi(configuration);

// there is a valid "issue" in the system
const ISSUE_ID = process.env.ISSUE_ID as string;

// there is a valid "dd_team" in the system
const DD_TEAM_DATA_ID = process.env.DD_TEAM_DATA_ID as string;

const params: v2.ErrorTrackingApiRemoveErrorTrackingIssueTeamOwnerRequest = {
  issueId: ISSUE_ID,
  teamId: DD_TEAM_DATA_ID,
};

apiInstance
  .removeErrorTrackingIssueTeamOwner(params)
  .then((data: any) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
