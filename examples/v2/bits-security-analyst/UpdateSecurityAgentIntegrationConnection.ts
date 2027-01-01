/**
 * Set an integration connection returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration();
const apiInstance = new v2.BitsSecurityAnalystApi(configuration);

// there is a valid "action_connection" in the system
const ACTION_CONNECTION_DATA_ID = process.env
  .ACTION_CONNECTION_DATA_ID as string;

const params: v2.BitsSecurityAnalystApiUpdateSecurityAgentIntegrationConnectionRequest =
  {
    body: {
      data: {
        id: "aws",
        type: "integration_connections",
        attributes: {
          connectionId: ACTION_CONNECTION_DATA_ID,
        },
      },
    },
    source: "aws",
  };

apiInstance
  .updateSecurityAgentIntegrationConnection(params)
  .then((data: v2.SecurityAgentIntegrationConnectionResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
