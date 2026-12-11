import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * Attributes for an AWS managed policy validation request.
 */
export class AWSManagedPolicyValidationRequestAttributes {
  /**
   * Your AWS Account ID without dashes.
   */
  "accountId": string;
  /**
   * Name of the AWS managed IAM policy to check, without the ARN prefix. Include the policy's
   * path if it has one, for example `job-function/ViewOnlyAccess`.
   */
  "managedPolicyName": string;
  /**
   * A container for additional, undeclared properties.
   * This is a holder for any undeclared properties as specified with
   * the 'additionalProperties' keyword in the OAS document.
   */
  "additionalProperties"?: { [key: string]: any };
  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    accountId: {
      baseName: "account_id",
      type: "string",
      required: true,
    },
    managedPolicyName: {
      baseName: "managed_policy_name",
      type: "string",
      required: true,
    },
    additionalProperties: {
      baseName: "additionalProperties",
      type: "{ [key: string]: any; }",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return AWSManagedPolicyValidationRequestAttributes.attributeTypeMap;
  }

  public constructor() {}
}
