/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EntityRiskContributorStatsElementType } from "./EntityRiskContributorStatsElementType";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Aggregated statistics for one contributor type.
 */
export class EntityRiskContributorTypeStats {
  /**
   * Number of elements counted for this type. For `signals` this is the number of signal firings.
   */
  "count": Int64;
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
  "ruleCount"?: Int64;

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
