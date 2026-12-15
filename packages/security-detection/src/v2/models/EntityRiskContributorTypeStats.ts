import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { EntityRiskContributorStatsElementType } from "./EntityRiskContributorStatsElementType";

/**
 * Aggregated statistics for one contributor type.
 */
export class EntityRiskContributorTypeStats {
  /**
   * Number of elements counted for this type. For `signals` this is the number of signal firings.
   */
  "count": number;
  /**
   * The contributor type these statistics describe.
   */
  "elementType": EntityRiskContributorStatsElementType;
  /**
   * Total risk score contributed by this type.
   */
  "riskScore": number;
  /**
   * Number of distinct detection rules. Only set when `element_type` is `signals`.
   */
  "ruleCount"?: number;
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
    count: {
      baseName: "count",
      type: "number",
      required: true,
      format: "int64",
    },
    elementType: {
      baseName: "element_type",
      type: "EntityRiskContributorStatsElementType",
      required: true,
    },
    riskScore: {
      baseName: "risk_score",
      type: "number",
      required: true,
      format: "double",
    },
    ruleCount: {
      baseName: "rule_count",
      type: "number",
      format: "int64",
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
    return EntityRiskContributorTypeStats.attributeTypeMap;
  }

  public constructor() {}
}
