import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { EntityRiskScoreContributionType } from "./EntityRiskScoreContributionType";

/**
 * How a contributor or modifier affects the risk score.
 */
export class EntityRiskScoreContribution {
  /**
   * The resulting impact on the risk score.
   */
  "scoreImpact": number;
  /**
   * Whether the contribution is applied as points or as a multiplier.
   */
  "type": EntityRiskScoreContributionType;
  /**
   * The raw multiplier value, not its effect on the score. Only set for multiplier contributions, and never for the `rule_diversity` modifier.
   */
  "value"?: number;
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
    scoreImpact: {
      baseName: "score_impact",
      type: "number",
      required: true,
      format: "double",
    },
    type: {
      baseName: "type",
      type: "EntityRiskScoreContributionType",
      required: true,
    },
    value: {
      baseName: "value",
      type: "number",
      format: "double",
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
    return EntityRiskScoreContribution.attributeTypeMap;
  }

  public constructor() {}
}
