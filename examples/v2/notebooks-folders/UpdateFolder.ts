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
configuration.unstableOperations["v2.createFolder"] = true;
configuration.unstableOperations["v2.deleteFolder"] = true;
configuration.unstableOperations["v2.updateFolder"] = true;
const apiInstance = new v2.NotebooksFoldersApi(configuration);

// there is a valid "folder" in the system
const FOLDER_DATA_ID = process.env.FOLDER_DATA_ID as string;

const params: v2.NotebooksFoldersApiUpdateFolderRequest = {
  body: {
    data: {
      type: "folders",
      id: FOLDER_DATA_ID,
      attributes: {
        name: "nbk-876-bdd-updated-Example-Notebooks-Folder",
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
