import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { EntityRiskScoreContribution } from "./EntityRiskScoreContribution";

/**
 * An entity-level modifier applied to the risk score.
 */
export class EntityRiskScoreModifier {
  /**
   * How a contributor or modifier affects the risk score.
   */
  "scoreContribution": EntityRiskScoreContribution;
  /**
   * The modifier type (for example, `rule_diversity`).
   */
  "type": string;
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
    scoreContribution: {
      baseName: "score_contribution",
      type: "EntityRiskScoreContribution",
      required: true,
    },
    type: {
      baseName: "type",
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
    return EntityRiskScoreModifier.attributeTypeMap;
  }

  public constructor() {}
}
