/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RoutingRuleTransformation } from "./RoutingRuleTransformation";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes for the team routing-rules entry-point rule.
 */
export class TeamRoutingRulesDataAttributes {
  /**
   * Transformations to apply to every Page routed to this team. These transformations are part of the entry-point rule and are limited to five per rule.
   */
  "transformations"?: Array<RoutingRuleTransformation>;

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
    transformations: {
      baseName: "transformations",
      type: "Array<RoutingRuleTransformation>",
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
    return TeamRoutingRulesDataAttributes.attributeTypeMap;
  }

  public constructor() {}
}
