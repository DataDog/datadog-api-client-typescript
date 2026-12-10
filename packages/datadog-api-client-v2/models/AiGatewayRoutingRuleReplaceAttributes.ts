/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { AiGatewayRoutingRuleFallbackStatusCode } from "./AiGatewayRoutingRuleFallbackStatusCode";
import { AiGatewayRoutingRuleTierRequest } from "./AiGatewayRoutingRuleTierRequest";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Partial route update. Omit tiers to preserve the entire graph, including hidden selections. Saved target IDs retain omitted settings. Replacing tiers must explicitly retain or remove every hidden occurrence.
 */
export class AiGatewayRoutingRuleReplaceAttributes {
  /**
   * Optional description of what the routing rule is for. Up to 500 characters.
   * Omit it or send null to keep the saved description. Send an empty string to clear it.
   */
  "description"?: string;
  /**
   * Optional human-readable name shown in place of the slug. Up to 100 characters on one line.
   * Omit it or send null to keep the saved display name. Send an empty string to clear it.
   */
  "displayName"?: string;
  /**
   * Saved route revision. A mismatched value returns 409 without changes.
   */
  "expectedUpdatedAt"?: Date;
  /**
   * Provider statuses on which a request moves on to the rule's next target, as it does for 429 and 5xx.
   * Omit it or send null to keep the saved list. Send an empty array to restore the default behavior.
   */
  "fallbackStatusCodes"?: Array<AiGatewayRoutingRuleFallbackStatusCode>;
  /**
   * Parent-local saved occurrence IDs explicitly removed from the submitted tiers. IDs must be distinct, belong to this route, and not also be retained.
   */
  "removedTargetIds"?: Array<Int64>;
  "tiers"?: Array<AiGatewayRoutingRuleTierRequest>;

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
    description: {
      baseName: "description",
      type: "string",
    },
    displayName: {
      baseName: "display_name",
      type: "string",
    },
    expectedUpdatedAt: {
      baseName: "expected_updated_at",
      type: "Date",
      format: "date-time",
    },
    fallbackStatusCodes: {
      baseName: "fallback_status_codes",
      type: "Array<AiGatewayRoutingRuleFallbackStatusCode>",
    },
    removedTargetIds: {
      baseName: "removed_target_ids",
      type: "Array<number>",
      format: "int64",
    },
    tiers: {
      baseName: "tiers",
      type: "Array<AiGatewayRoutingRuleTierRequest>",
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
    return AiGatewayRoutingRuleReplaceAttributes.attributeTypeMap;
  }

  public constructor() {}
}
