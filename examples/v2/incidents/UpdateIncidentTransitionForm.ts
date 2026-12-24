/**
 * Update an incident transition form returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateIncidentTransitionForm"] = true;
const apiInstance = new v2.IncidentsApi(configuration);

// there is a valid "incident_transition_form" in the system
const INCIDENT_TRANSITION_FORM_DATA_ID = process.env
  .INCIDENT_TRANSITION_FORM_DATA_ID as string;

const params: v2.IncidentsApiUpdateIncidentTransitionFormRequest = {
  body: {
    data: {
      id: INCIDENT_TRANSITION_FORM_DATA_ID,
      type: "transition_forms",
      attributes: {
        elements: [],
      },
    },
  },
  transitionFormId: INCIDENT_TRANSITION_FORM_DATA_ID,
};

apiInstance
  .updateIncidentTransitionForm(params)
  .then((data: v2.IncidentTransitionFormResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
