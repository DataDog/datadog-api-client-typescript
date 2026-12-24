/**
 * Patch an entity returns "ACCEPTED" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
const apiInstance = new v2.SoftwareCatalogApi(configuration);

// there is a valid "entity" in the system
const ENTITY_DATA_0_ATTRIBUTES_NAME = process.env
  .ENTITY_DATA_0_ATTRIBUTES_NAME as string;

const params: v2.SoftwareCatalogApiUpdateCatalogEntityRequest = {
  body: {
    apiVersion: "v3",
    kind: "service",
    metadata: {
      name: ENTITY_DATA_0_ATTRIBUTES_NAME,
    },
  },
};

apiInstance
  .updateCatalogEntity(params)
  .then((data: v2.UpsertCatalogEntityResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
