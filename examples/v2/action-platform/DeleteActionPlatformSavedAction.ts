/**
 * Delete a saved action returns "No Content" response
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

const params: v2.ActionPlatformApiDeleteActionPlatformSavedActionRequest = {
  savedActionId: SAVED_ACTION_DATA_ID,
};

apiInstance
  .deleteActionPlatformSavedAction(params)
  .then((data: any) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
