import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { AWSManagedPolicyValidationStatus } from "./AWSManagedPolicyValidationStatus";

/**
 * Attributes for an AWS managed policy validation response.
 */
export class AWSManagedPolicyValidationResponseAttributes {
  /**
   * Name of the IAM role or IAM user that was checked. Omitted when Datadog could not determine it.
   */
  "iamIdentityName"?: string;
  /**
   * Result of the managed policy check. `VALIDATION_STATUS_OK` means the policy is attached and
   * `VALIDATION_STATUS_MISSING_POLICY` means it is not. `VALIDATION_STATUS_CREDENTIAL_ERROR` and
   * `VALIDATION_STATUS_PERMISSION_ERROR` mean Datadog could not complete the check because it could
   * not assume the integration's credentials or was not allowed to list its attached policies.
   * `VALIDATION_STATUS_UNSPECIFIED` is the default value and is not returned for a completed check;
   * treat it as an unknown result.
   */
  "status": AWSManagedPolicyValidationStatus;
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
    iamIdentityName: {
      baseName: "iam_identity_name",
      type: "string",
    },
    status: {
      baseName: "status",
      type: "AWSManagedPolicyValidationStatus",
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
    return AWSManagedPolicyValidationResponseAttributes.attributeTypeMap;
  }

  public constructor() {}
}
