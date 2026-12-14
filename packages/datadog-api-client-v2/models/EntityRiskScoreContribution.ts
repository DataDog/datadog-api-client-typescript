/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EntityRiskScoreContributionType } from "./EntityRiskScoreContributionType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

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
