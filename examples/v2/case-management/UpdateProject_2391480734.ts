/**
 * Update a project with a custom default work type returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
const apiInstance = new v2.CaseManagementApi(configuration);

// there is a valid "project" with a custom "case_type" in the system
const PROJECT_WITH_TYPE_DATA_ID = process.env
  .PROJECT_WITH_TYPE_DATA_ID as string;

// there is a valid "case_type" in the system
const CASE_TYPE_ID = process.env.CASE_TYPE_ID as string;

const params: v2.CaseManagementApiUpdateProjectRequest = {
  body: {
    data: {
      type: "project",
      attributes: {
        defaultWorkTypeId: CASE_TYPE_ID,
      },
    },
  },
  projectId: PROJECT_WITH_TYPE_DATA_ID,
};

apiInstance
  .updateProject(params)
  .then((data: v2.ProjectResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
