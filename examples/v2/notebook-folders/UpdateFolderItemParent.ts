/**
 * Update an item's parent folder returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateFolderItemParent"] = true;
const apiInstance = new v2.NotebookFoldersApi(configuration);

const params: v2.NotebookFoldersApiUpdateFolderItemParentRequest = {
  body: {
    data: {
      id: "44444444-4444-4444-8444-444444444444",
      type: "folders",
    },
  },
  item: "notebook:1234",
};

apiInstance
  .updateFolderItemParent(params)
  .then((data: v2.FolderItemParentResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
