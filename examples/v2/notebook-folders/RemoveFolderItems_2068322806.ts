/**
 * Remove initial contents from a notebook folder returns empty linkage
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

// there is a valid "folder_with_initial_contents" in the system
const FOLDER_WITH_INITIAL_CONTENTS_DATA_ID = process.env
  .FOLDER_WITH_INITIAL_CONTENTS_DATA_ID as string;

// there is a valid "destination_folder" in the system
const DESTINATION_FOLDER_DATA_ID = process.env
  .DESTINATION_FOLDER_DATA_ID as string;

const params: v2.NotebookFoldersApiRemoveFolderItemsRequest = {
  body: {
    data: [
      {
        type: "folders",
        id: DESTINATION_FOLDER_DATA_ID,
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
