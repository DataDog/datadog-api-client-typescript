/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RuleIncludedScorecardAttributes } from "./RuleIncludedScorecardAttributes";
import { ScorecardType } from "./ScorecardType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The scorecard a rule belongs to, returned with `include=scorecard`.
 */
export class RuleIncludedScorecard {
  /**
   * Attributes of a scorecard.
   */
  "attributes"?: RuleIncludedScorecardAttributes;
  /**
   * The unique ID of the scorecard.
   */
  "id": string;
  /**
   * The JSON:API type for scorecard.
   */
  "type": ScorecardType;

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
      type: "RuleIncludedScorecardAttributes",
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "ScorecardType",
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
    return RuleIncludedScorecard.attributeTypeMap;
  }

  public constructor() {}
}
