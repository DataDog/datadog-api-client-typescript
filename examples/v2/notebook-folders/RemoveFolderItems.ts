/**
 * Remove items from a notebook folder returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.removeFolderItems"] = true;
const apiInstance = new v2.NotebookFoldersApi(configuration);

const params: v2.NotebookFoldersApiRemoveFolderItemsRequest = {
  body: {
    data: [
      {
        id: "12345",
        type: "notebooks",
      },
    ],
  },
  folderId: "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
};

apiInstance
  .removeFolderItems(params)
  .then((data: v2.FolderDetailResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
