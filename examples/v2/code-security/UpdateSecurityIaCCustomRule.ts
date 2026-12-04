/**
 * Update an IaC custom rule returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateSecurityIaCCustomRule"] = true;
const apiInstance = new v2.CodeSecurityApi(configuration);

const params: v2.CodeSecurityApiUpdateSecurityIaCCustomRuleRequest = {
  body: {
    data: {
      attributes: {
        category: "encryption",
        cweId: "CWE-311",
        description: "S3 buckets must encrypt data at rest.",
        isPublished: true,
        name: "S3 bucket without encryption",
        platform: "terraform",
        provider: "aws",
        regoQuery: `package datadog

DatadogPolicy contains result if {
	some i, doc in input.document
	some type, resources in doc.resource
	some name, resource in resources
	type == "aws_s3_bucket"
	not resource.server_side_encryption_configuration
	result := {
		"documentId": doc.id,
		"resourceType": type,
		"resourceName": name,
		"searchKey": sprintf("resource.%s.%s", [type, name]),
	}
}`,
        sampleFile: `resource "aws_s3_bucket" "my_bucket" {
  bucket = "my-bucket"
}`,
        severity: "high",
      },
      id: "custom-terraform-aws-s3-bucket-without-encryption",
      type: "iac_custom_rules",
    },
  },
  ruleId: "rule_id",
};

apiInstance
  .updateSecurityIaCCustomRule(params)
  .then((data: v2.SecurityIaCCustomRuleResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
