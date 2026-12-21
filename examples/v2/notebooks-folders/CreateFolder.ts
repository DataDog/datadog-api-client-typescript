/**
 * Create a notebook folder returns "Created" response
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
const apiInstance = new v2.NotebooksFoldersApi(configuration);

const params: v2.NotebooksFoldersApiCreateFolderRequest = {
  body: {
    data: {
      type: "folders",
      attributes: {
        name: "nbk-876-bdd-create-Example-Notebooks-Folder",
        description: "Created by the API BDD suite",
      },
    },
  },
};

apiInstance
  .createFolder(params)
  .then((data: v2.FolderResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
