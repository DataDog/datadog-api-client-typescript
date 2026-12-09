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
const apiInstance = new v2.NotebookFoldersApi(configuration);

const params: v2.NotebookFoldersApiCreateFolderRequest = {
  body: {
    data: {
      attributes: {
        description: undefined,
        name: "L",
      },
      relationships: {
        items: {
          data: [
            {
              id: "12345",
              type: "notebooks",
            },
          ],
        },
      },
      type: "folders",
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
