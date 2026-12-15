/**
 * Resume a Bits AI investigation returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.resumeInvestigation"] = true;
const apiInstance = new v2.BitsAIApi(configuration);

const params: v2.BitsAIApiResumeInvestigationRequest = {
  body: {
    data: {
      attributes: {
        message: "Check the deployment timeline.",
      },
      type: "resume_investigation_request",
    },
  },
  id: "id",
};

apiInstance
  .resumeInvestigation(params)
  .then((data: v2.ResumeInvestigationResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
