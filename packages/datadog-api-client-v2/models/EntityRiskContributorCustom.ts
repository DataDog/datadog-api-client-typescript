/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EntityRiskScoreContribution } from "./EntityRiskScoreContribution";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Cloud SIEM-specific scoring fields for a single contributor.
 */
export class EntityRiskContributorCustom {
  /**
   * Number of firings that counted toward the score. Only set for detection-rule contributors.
   */
  "countedFirings"?: Int64;
  /**
   * Log sources evaluated by the detection rule. Only set for detection-rule contributors.
   */
  "logSources"?: Array<string>;
  /**
   * How a contributor or modifier affects the risk score.
   */
  "scoreContribution": EntityRiskScoreContribution;
  /**
   * Total number of times the rule fired. Only set for detection-rule contributors.
   */
  "totalFirings"?: Int64;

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
    countedFirings: {
      baseName: "counted_firings",
      type: "number",
      format: "int64",
    },
    logSources: {
      baseName: "log_sources",
      type: "Array<string>",
    },
    scoreContribution: {
      baseName: "score_contribution",
      type: "EntityRiskScoreContribution",
      required: true,
    },
    totalFirings: {
      baseName: "total_firings",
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
    return EntityRiskContributorCustom.attributeTypeMap;
  }

  public constructor() {}
}
