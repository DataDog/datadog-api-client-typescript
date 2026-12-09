/**
 * Detach an item from its parent folder returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.removeFolderItemParent"] = true;
const apiInstance = new v2.NotebookFoldersApi(configuration);

const params: v2.NotebookFoldersApiRemoveFolderItemParentRequest = {
  item: "notebook:1234",
};

apiInstance
  .removeFolderItemParent(params)
  .then((data: v2.FolderItemParentResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
