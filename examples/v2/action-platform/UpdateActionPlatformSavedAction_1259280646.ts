/**
 * Updating a saved action selects the resource by its path identifier
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
const apiInstance = new v2.ActionPlatformApi(configuration);

// there is a valid "saved_action" in the system
const SAVED_ACTION_DATA_ID = process.env.SAVED_ACTION_DATA_ID as string;

const params: v2.ActionPlatformApiUpdateActionPlatformSavedActionRequest = {
  body: {
    data: {
      id: "00000000-0000-0000-0000-000000000000",
      type: "saved_actions",
      attributes: {
        name: "Updated saved action exampleactionplatform",
      },
    },
  },
  savedActionId: SAVED_ACTION_DATA_ID,
};

apiInstance
  .updateActionPlatformSavedAction(params)
  .then((data: v2.ActionPlatformSavedActionResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
