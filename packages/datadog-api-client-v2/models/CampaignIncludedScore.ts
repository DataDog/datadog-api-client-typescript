/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CampaignIncludedScoreAttributes } from "./CampaignIncludedScoreAttributes";
import { ScorecardScoreDataType } from "./ScorecardScoreDataType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A score of a campaign, returned with `include=scores`. The campaign score has the ID of the campaign and the aggregation `campaign`.
 * A rule score has the aggregation `campaign-rule`. Scores can lag a few minutes behind a change to the campaign or its rules.
 */
export class CampaignIncludedScore {
  /**
   * Attributes of a campaign score.
   */
  "attributes"?: CampaignIncludedScoreAttributes;
  /**
   * The ID of the score.
   */
  "id": string;
  /**
   * The JSON:API resource type.
   */
  "type": ScorecardScoreDataType;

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
    attributes: {
      baseName: "attributes",
      type: "CampaignIncludedScoreAttributes",
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "ScorecardScoreDataType",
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
    return CampaignIncludedScore.attributeTypeMap;
  }

  public constructor() {}
}
