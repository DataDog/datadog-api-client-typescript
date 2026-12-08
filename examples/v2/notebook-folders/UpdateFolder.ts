/**
 * Update a notebook folder returns "OK" response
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

// there is a valid "folder" in the system
const FOLDER_DATA_ID = process.env.FOLDER_DATA_ID as string;

const params: v2.NotebookFoldersApiUpdateFolderRequest = {
  body: {
    data: {
      type: "folders",
      id: FOLDER_DATA_ID,
      attributes: {
        name: "Example-Notebook-Folder",
        description: "Updated by the API BDD suite",
      },
    },
  },
  folderId: FOLDER_DATA_ID,
};

apiInstance
  .updateFolder(params)
  .then((data: v2.FolderResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
