/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EntityRiskContributor } from "./EntityRiskContributor";
import { EntityRiskContributorTypeStats } from "./EntityRiskContributorTypeStats";
import { EntityRiskScoreModifier } from "./EntityRiskScoreModifier";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Cloud SIEM-specific scoring data for the entity.
 */
export class EntityRiskContributorsCustom {
  /**
   * Top contributors across all types, selected by score impact. The `sort` parameter controls their order. Detection-rule contributors are grouped by rule ID, rule title, and severity, so a single rule may produce multiple entries at different severities.
   */
  "contributors": Array<EntityRiskContributor>;
  /**
   * Entity-level modifiers applied to the risk score.
   */
  "scoreModifiers"?: Array<EntityRiskScoreModifier>;
  /**
   * Per-type composition of the entity's risk score.
   */
  "statsByType": Array<EntityRiskContributorTypeStats>;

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
    contributors: {
      baseName: "contributors",
      type: "Array<EntityRiskContributor>",
      required: true,
    },
    scoreModifiers: {
      baseName: "score_modifiers",
      type: "Array<EntityRiskScoreModifier>",
    },
    statsByType: {
      baseName: "stats_by_type",
      type: "Array<EntityRiskContributorTypeStats>",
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
    return EntityRiskContributorsCustom.attributeTypeMap;
  }

  public constructor() {}
}
