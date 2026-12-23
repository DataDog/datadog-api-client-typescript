/**
 * Update postmortem template returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateIncidentPostmortemTemplate"] = true;
const apiInstance = new v2.IncidentsApi(configuration);

const params: v2.IncidentsApiUpdateIncidentPostmortemTemplateRequest = {
  body: {
    data: {
      id: "00000000-0000-0000-0000-000000000000",
      type: "postmortem_templates",
      attributes: {
        name: "Standard Postmortem Template",
        content:
          "# Overview\n\n# What Happened\n\n# Timeline\n\n# Action Items",
        isDefault: new Date(2024, 1, 1, 0, 0, 0, 0),
        location: "datadog_notebooks",
        confluencePostmortemSettings: {
          accountId: "123456",
          spaceId: "789012",
          parentId: "345678",
        },
        googleDocsPostmortemSettings: {
          accountId: "123456",
          parentFolderId: "789012",
        },
      },
      relationships: {
        incidentType: {
          data: {
            id: "00000000-0000-0000-0000-000000000009",
            type: "incident_types",
          },
        },
      },
    },
  },
  templateId: "template_id",
};

apiInstance
  .updateIncidentPostmortemTemplate(params)
  .then((data: v2.PostmortemTemplateResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
