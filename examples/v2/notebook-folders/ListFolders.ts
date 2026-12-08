/**
 * List notebook folders returns "OK" response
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
const FOLDER_DATA_ATTRIBUTES_NAME = process.env
  .FOLDER_DATA_ATTRIBUTES_NAME as string;

const params: v2.NotebookFoldersApiListFoldersRequest = {
  filterQ: FOLDER_DATA_ATTRIBUTES_NAME,
};

apiInstance
  .listFolders(params)
  .then((data: v2.FolderListResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
