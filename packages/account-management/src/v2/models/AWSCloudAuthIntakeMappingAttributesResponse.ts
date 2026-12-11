import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * Attributes for AWS cloud authentication intake mapping response.
 */
export class AWSCloudAuthIntakeMappingAttributesResponse {
  /**
   * AWS caller ARN pattern allowed to authenticate for telemetry submission. ARN syntax and AWS integration membership are validated by the server. For an assumed role, use the STS assumed-role ARN with a trailing /* wildcard to match its sessions.
   */
  "arnPattern": string;
  /**
   * Workload capabilities enabled on the intake mapping. The only supported value is `par_enrollment`, which allows Private Action Runner enrollment through this mapping. Adding or removing it requires the `on_prem_runner_write` permission in addition to the permission to edit the mapping. If you omit this field when you create a mapping, no capabilities are enabled. The API rejects unknown and duplicate values.
   */
  "capabilities"?: Array<string>;
  /**
   * Deprecated. Use `capabilities` instead. Whether Private Action Runner enrollment is enabled for this mapping.
   */
  "parEnrollmentEnabled"?: boolean;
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
    arnPattern: {
      baseName: "arn_pattern",
      type: "string",
      required: true,
    },
    capabilities: {
      baseName: "capabilities",
      type: "Array<string>",
    },
    parEnrollmentEnabled: {
      baseName: "par_enrollment_enabled",
      type: "boolean",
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
    return AWSCloudAuthIntakeMappingAttributesResponse.attributeTypeMap;
  }

  public constructor() {}
}
