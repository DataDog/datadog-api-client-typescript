/**
 * Create an incident transition form returns "Created" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createIncidentTransitionForm"] = true;
const apiInstance = new v2.IncidentsApi(configuration);

const params: v2.IncidentsApiCreateIncidentTransitionFormRequest = {
  body: {
    data: {
      type: "transition_forms",
      attributes: {
        incidentState: "resolved",
        elements: [
          {
            elementType: "user_defined_field",
            objectId: "00000000-0000-0000-0000-000000000003",
            required: true,
          },
        ],
      },
      relationships: {
        incidentType: {
          data: {
            id: "00000000-0000-0000-0000-000000000001",
            type: "incident_types",
          },
        },
      },
    },
  },
};

apiInstance
  .createIncidentTransitionForm(params)
  .then((data: v2.IncidentTransitionFormResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
