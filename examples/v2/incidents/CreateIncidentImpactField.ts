/**
 * Create an incident impact field returns "Created" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createIncidentImpactField"] = true;
const apiInstance = new v2.IncidentsApi(configuration);

const params: v2.IncidentsApiCreateIncidentImpactFieldRequest = {
  body: {
    data: {
      type: "impact_fields",
      attributes: {
        name: "customer_impact_scope",
        displayName: "Customer Impact Scope",
        fieldType: "dropdown",
        tagKey: "env",
        fieldChoices: [
          {
            value: "critical",
            displayName: "Critical",
            description: "Affects all customers",
          },
        ],
      },
      relationships: {
        incidentType: {
          data: {
            id: "00000000-0000-0000-0000-000000000000",
            type: "incident_types",
          },
        },
      },
    },
  },
};

apiInstance
  .createIncidentImpactField(params)
  .then((data: v2.IncidentImpactFieldResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
