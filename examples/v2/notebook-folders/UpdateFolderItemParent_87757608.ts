/**
 * Update a nested folder's parent returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.addFolderItemParent"] = true;
configuration.unstableOperations["v2.addFolderItems"] = true;
configuration.unstableOperations["v2.createFolder"] = true;
configuration.unstableOperations["v2.deleteFolder"] = true;
configuration.unstableOperations["v2.getFolder"] = true;
configuration.unstableOperations["v2.listFolderItems"] = true;
configuration.unstableOperations["v2.listFolders"] = true;
configuration.unstableOperations["v2.removeFolderItemParent"] = true;
configuration.unstableOperations["v2.removeFolderItems"] = true;
configuration.unstableOperations["v2.updateFolder"] = true;
configuration.unstableOperations["v2.updateFolderItemParent"] = true;
const apiInstance = new v2.NotebookFoldersApi(configuration);

// the "folder" contains the "destination_folder"

// there is a valid "target_folder" in the system
const TARGET_FOLDER_DATA_ID = process.env.TARGET_FOLDER_DATA_ID as string;

const params: v2.NotebookFoldersApiUpdateFolderItemParentRequest = {
  body: {
    data: {
      type: "folders",
      id: TARGET_FOLDER_DATA_ID,
    },
  },
  item: "folder:12345",
};

apiInstance
  .updateFolderItemParent(params)
  .then((data: v2.FolderItemParentResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
