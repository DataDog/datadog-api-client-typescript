import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { AWSManagedPolicyValidationRequestData } from "./AWSManagedPolicyValidationRequestData";

/**
 * AWS managed policy validation request body.
 */
export class AWSManagedPolicyValidationRequest {
  /**
   * AWS managed policy validation request data.
   */
  "data": AWSManagedPolicyValidationRequestData;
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
    data: {
      baseName: "data",
      type: "AWSManagedPolicyValidationRequestData",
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
    return AWSManagedPolicyValidationRequest.attributeTypeMap;
  }

  public constructor() {}
}
