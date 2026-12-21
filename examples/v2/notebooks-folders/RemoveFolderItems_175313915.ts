/**
 * Detach initial folder contents returns empty linkage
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
configuration.unstableOperations["v2.removeFolderItems"] = true;
const apiInstance = new v2.NotebooksFoldersApi(configuration);

// there is a valid "folder_with_initial_contents" in the system
const FOLDER_WITH_INITIAL_CONTENTS_DATA_ID = process.env
  .FOLDER_WITH_INITIAL_CONTENTS_DATA_ID as string;

// there is a valid "destination_folder" in the system
const DESTINATION_FOLDER_DATA_ID = process.env
  .DESTINATION_FOLDER_DATA_ID as string;

// there is a valid "notebook" in the system

const params: v2.NotebooksFoldersApiRemoveFolderItemsRequest = {
  body: {
    data: [
      {
        type: "folders",
        id: DESTINATION_FOLDER_DATA_ID,
      },
      {
        type: "notebooks",
        id: "123456",
      },
    ],
  },
  folderId: FOLDER_WITH_INITIAL_CONTENTS_DATA_ID,
};

apiInstance
  .removeFolderItems(params)
  .then((data: v2.FolderDetailResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
