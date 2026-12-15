/**
 * Add a team owner to an issue returns "OK" response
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
const apiInstance = new v2.ErrorTrackingApi(configuration);

// there is a valid "issue" in the system
const ISSUE_ID = process.env.ISSUE_ID as string;

// there is a valid "dd_team" in the system
const DD_TEAM_DATA_ID = process.env.DD_TEAM_DATA_ID as string;

const params: v2.ErrorTrackingApiAddErrorTrackingIssueTeamOwnerRequest = {
  body: {
    data: {
      id: DD_TEAM_DATA_ID,
      type: "team",
    },
  },
  issueId: ISSUE_ID,
};

apiInstance
  .addErrorTrackingIssueTeamOwner(params)
  .then((data: v2.IssueResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
