/**
 * Get the users affected by an issue returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.getErrorTrackingIssueImpactedUsers"] =
  true;
const apiInstance = new v2.ErrorTrackingApi(configuration);

// there is a valid "issue" in the system
const ISSUE_ID = process.env.ISSUE_ID as string;

const params: v2.ErrorTrackingApiGetErrorTrackingIssueImpactedUsersRequest = {
  issueId: ISSUE_ID,
  filterFrom: 1635333071000,
  filterTo: 1636629071000,
  filterSegmentNames: ["Power Users"],
  filterSegmentOnly: true,
};

apiInstance
  .getErrorTrackingIssueImpactedUsers(params)
  .then((data: v2.IssueImpactedUsersResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
