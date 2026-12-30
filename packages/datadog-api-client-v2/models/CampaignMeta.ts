/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Counts for the campaign, returned with `include_meta=true`. Counts can lag a few minutes behind a change to the campaign or its rules.
 */
export class CampaignMeta {
  /**
   * The number of entities in the campaign.
   */
  "entityCount"?: Int64;
  /**
   * The number of rules in the campaign.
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
    entityCount: {
      baseName: "entity_count",
      type: "number",
      format: "int64",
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
    return CampaignMeta.attributeTypeMap;
  }

  public constructor() {}
}
