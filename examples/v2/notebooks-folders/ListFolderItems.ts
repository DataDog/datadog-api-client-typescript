/**
 * List items in a notebook folder returns "OK" response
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
configuration.unstableOperations["v2.listFolderItems"] = true;
const apiInstance = new v2.NotebooksFoldersApi(configuration);

// there is a valid "folder" in the system
const FOLDER_DATA_ID = process.env.FOLDER_DATA_ID as string;

const params: v2.NotebooksFoldersApiListFolderItemsRequest = {
  folderId: FOLDER_DATA_ID,
};

apiInstance
  .listFolderItems(params)
  .then((data: v2.FolderItemsResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
