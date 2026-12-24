/**
 * Import incident user-defined field values returns "Created" response
 */

import * as fs from "fs";
import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.importIncidentUserDefinedFieldValues"] =
  true;
const apiInstance = new v2.IncidentsApi(configuration);

const params: v2.IncidentsApiImportIncidentUserDefinedFieldValuesRequest = {
  fieldId: "00000000-0000-0000-0000-000000000000",
  columnName: "service",
  file: {
    data: Buffer.from(
      fs.readFileSync("incident-user-defined-field-values.csv", "utf8")
    ),
    name: "incident-user-defined-field-values.csv",
  },
};

apiInstance
  .importIncidentUserDefinedFieldValues(params)
  .then((data: v2.IncidentUserDefinedFieldResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
