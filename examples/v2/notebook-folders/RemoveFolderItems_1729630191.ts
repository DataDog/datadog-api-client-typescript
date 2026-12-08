/**
 * Remove a nested folder returns "OK" response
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
const FOLDER_MEMBERSHIP_DATA_ID = process.env
  .FOLDER_MEMBERSHIP_DATA_ID as string;
const FOLDER_MEMBERSHIP_DATA_RELATIONSHIPS_ITEMS_DATA_0_ID = process.env
  .FOLDER_MEMBERSHIP_DATA_RELATIONSHIPS_ITEMS_DATA_0_ID as string;

const params: v2.NotebookFoldersApiRemoveFolderItemsRequest = {
  body: {
    data: [
      {
        type: "folders",
        id: FOLDER_MEMBERSHIP_DATA_RELATIONSHIPS_ITEMS_DATA_0_ID,
      },
    ],
  },
  folderId: FOLDER_MEMBERSHIP_DATA_ID,
};

apiInstance
  .removeFolderItems(params)
  .then((data: v2.FolderDetailResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
