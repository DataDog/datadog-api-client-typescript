/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentGroupingOnMatch } from "./SecurityAgentGroupingOnMatch";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A Cloud SIEM signal grouping strategy selected for Bits Security Analyst.
 */
export class SecurityAgentGroupingStrategy {
  /**
   * Behavior applied when a signal matches a grouping strategy.
   */
  "onMatch": SecurityAgentGroupingOnMatch;
  /**
   * Identifier of the Cloud SIEM signal grouping strategy.
   */
  "strategyId": string;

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
    onMatch: {
      baseName: "on_match",
      type: "SecurityAgentGroupingOnMatch",
      required: true,
    },
    strategyId: {
      baseName: "strategy_id",
      type: "string",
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
    return SecurityAgentGroupingStrategy.attributeTypeMap;
  }

  public constructor() {}
}
