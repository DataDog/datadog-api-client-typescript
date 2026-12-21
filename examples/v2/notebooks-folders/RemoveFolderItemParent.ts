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
configuration.unstableOperations["v2.addFolderItems"] = true;
configuration.unstableOperations["v2.createFolder"] = true;
configuration.unstableOperations["v2.deleteFolder"] = true;
configuration.unstableOperations["v2.removeFolderItemParent"] = true;
const apiInstance = new v2.NotebooksFoldersApi(configuration);

// there is a valid "destination_folder" in the system

const params: v2.NotebooksFoldersApiRemoveFolderItemParentRequest = {
  item: "folder:",
};

apiInstance
  .removeFolderItemParent(params)
  .then((data: v2.FolderItemParentResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
