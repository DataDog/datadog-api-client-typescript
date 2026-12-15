import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { AWSManagedPolicyValidationRequestAttributes } from "./AWSManagedPolicyValidationRequestAttributes";
import { AWSManagedPolicyValidationType } from "./AWSManagedPolicyValidationType";

/**
 * AWS managed policy validation request data.
 */
export class AWSManagedPolicyValidationRequestData {
  /**
   * Attributes for an AWS managed policy validation request.
   */
  "attributes": AWSManagedPolicyValidationRequestAttributes;
  /**
   * AWS managed policy validation resource type.
   */
  "type": AWSManagedPolicyValidationType;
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
    attributes: {
      baseName: "attributes",
      type: "AWSManagedPolicyValidationRequestAttributes",
      required: true,
    },
    type: {
      baseName: "type",
      type: "AWSManagedPolicyValidationType",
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
    return AWSManagedPolicyValidationRequestData.attributeTypeMap;
  }

  public constructor() {}
}
