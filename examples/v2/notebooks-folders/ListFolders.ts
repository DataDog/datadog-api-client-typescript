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
configuration.unstableOperations["v2.createFolder"] = true;
configuration.unstableOperations["v2.deleteFolder"] = true;
configuration.unstableOperations["v2.listFolders"] = true;
const apiInstance = new v2.NotebooksFoldersApi(configuration);

// there is a valid "folder" in the system
const FOLDER_DATA_ATTRIBUTES_NAME = process.env
  .FOLDER_DATA_ATTRIBUTES_NAME as string;

const params: v2.NotebooksFoldersApiListFoldersRequest = {
  filterQ: FOLDER_DATA_ATTRIBUTES_NAME,
  pageNumber: 1,
  pageSize: 1,
};

apiInstance
  .listFolders(params)
  .then((data: v2.FolderListResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
