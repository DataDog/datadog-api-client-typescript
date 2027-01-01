/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { State } from "./State";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Scorecard outcome for a single entity and rule. A request that sends the same `rule_id` and `entity_reference` twice returns 400. When two references name the same entity in different forms, such as `service:my-service` and `service:default/my-service`, the first result is kept.
 * A result for an unknown `rule_id` is skipped. An outcome counts in scores and campaigns only when its entity is in the rule's scope.
 */
export class UpdateOutcomesAsyncRequestItem {
  /**
   * The unique reference for an IDP entity, as `kind:name` or `kind:namespace/name`.
   */
  "entityReference": string;
  /**
   * Any remarks regarding the scorecard rule's evaluation. Supports HTML hyperlinks.
   */
  "remarks"?: string;
  /**
   * The unique ID for a scorecard rule.
   */
  "ruleId": string;
  /**
   * The state of the rule evaluation.
   */
  "state": State;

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
    entityReference: {
      baseName: "entity_reference",
      type: "string",
      required: true,
    },
    remarks: {
      baseName: "remarks",
      type: "string",
    },
    ruleId: {
      baseName: "rule_id",
      type: "string",
      required: true,
    },
    state: {
      baseName: "state",
      type: "State",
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
    return UpdateOutcomesAsyncRequestItem.attributeTypeMap;
  }

  public constructor() {}
}
