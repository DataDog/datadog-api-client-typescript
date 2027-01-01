/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { OutcomeRelationshipEntity } from "./OutcomeRelationshipEntity";
import { RelationshipToOutcome } from "./RelationshipToOutcome";
import { RelationshipToRuleData } from "./RelationshipToRuleData";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The JSON:API relationships of an outcome.
 */
export class RuleOutcomeRelationships {
  /**
   * The entity of the outcome. With `include=entity`, the entity is in `included`.
   */
  "entity"?: OutcomeRelationshipEntity;
  /**
   * The JSON:API relationship to a scorecard outcome.
   */
  "rule"?: RelationshipToOutcome;
  /**
   * Relationship data for a rule.
   */
  "scorecard"?: RelationshipToRuleData;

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
    entity: {
      baseName: "entity",
      type: "OutcomeRelationshipEntity",
    },
    rule: {
      baseName: "rule",
      type: "RelationshipToOutcome",
    },
    scorecard: {
      baseName: "scorecard",
      type: "RelationshipToRuleData",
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
    return RuleOutcomeRelationships.attributeTypeMap;
  }

  public constructor() {}
}
