import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * The regression that reopened the issue.
 */
export class IssueStateChangeRegression {
  /**
   * Timestamp when the issue regressed.
   */
  "regressedAt"?: Date;
  /**
   * Version in which the issue regressed.
   */
  "regressedAtVersion"?: string;
  /**
   * Timestamp when the issue was resolved before the regression.
   */
  "resolvedAt"?: Date;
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
    regressedAt: {
      baseName: "regressed_at",
      type: "Date",
      format: "date-time",
    },
    regressedAtVersion: {
      baseName: "regressed_at_version",
      type: "string",
    },
    resolvedAt: {
      baseName: "resolved_at",
      type: "Date",
      format: "date-time",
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
    return IssueStateChangeRegression.attributeTypeMap;
  }

  public constructor() {}
}
