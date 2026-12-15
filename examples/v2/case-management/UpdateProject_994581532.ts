/**
 * Update a project with pinned Jira integration template returns "OK" response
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

const params: v2.CaseManagementApiUpdateProjectRequest = {
  body: {
    data: {
      type: "project",
      attributes: {
        settings: {
          integrationJira: {
            templateId: "8c6a4d6e-3f2b-4c1a-9e7d-2b5f0a1c9d84",
            inboundCreation: {
              enabled: true,
              workTypeId: "00000000-0000-0000-0000-000000000001",
            },
          },
        },
      },
    },
  },
  projectId: "project_id",
};

apiInstance
  .updateProject(params)
  .then((data: v2.ProjectResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
