/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes of a campaign score.
 */
export class CampaignIncludedScoreAttributes {
  /**
   * What the score covers, `campaign` or `campaign-rule`.
   */
  "aggregation"?: string;
  /**
   * The denominator of the score.
   */
  "denominator"?: Int64;
  /**
   * The numerator of the score.
   */
  "numerator"?: Int64;
  /**
   * The score, as a percentage from 0 to 100.
   */
  "score"?: number;
  /**
   * The number of failing outcomes.
   */
  "totalFail"?: Int64;
  /**
   * The number of outcomes with no data.
   */
  "totalNoData"?: Int64;
  /**
   * The number of passing outcomes.
   */
  "totalPass"?: Int64;
  /**
   * The number of skipped outcomes.
   */
  "totalSkip"?: Int64;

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
    aggregation: {
      baseName: "aggregation",
      type: "string",
    },
    denominator: {
      baseName: "denominator",
      type: "number",
      format: "int64",
    },
    numerator: {
      baseName: "numerator",
      type: "number",
      format: "int64",
    },
    score: {
      baseName: "score",
      type: "number",
      format: "double",
    },
    totalFail: {
      baseName: "total_fail",
      type: "number",
      format: "int64",
    },
    totalNoData: {
      baseName: "total_no_data",
      type: "number",
      format: "int64",
    },
    totalPass: {
      baseName: "total_pass",
      type: "number",
      format: "int64",
    },
    totalSkip: {
      baseName: "total_skip",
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
    return CampaignIncludedScoreAttributes.attributeTypeMap;
  }

  public constructor() {}
}
