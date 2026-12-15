import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * Supporting evidence item for a deployment gate rule failure.
 */
export class DeploymentGateRuleFailureEvidence {
  /**
   * Category of the finding, such as `error_rate`.
   */
  "category": string;
  /**
   * Human-readable explanation of what the analysis found.
   */
  "finding": string;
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
    category: {
      baseName: "category",
      type: "string",
      required: true,
    },
    finding: {
      baseName: "finding",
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
    return DeploymentGateRuleFailureEvidence.attributeTypeMap;
  }

  public constructor() {}
}
