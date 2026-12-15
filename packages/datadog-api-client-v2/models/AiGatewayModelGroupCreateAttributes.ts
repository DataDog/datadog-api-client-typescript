/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { AiGatewayMaxReasoningLevel } from "./AiGatewayMaxReasoningLevel";
import { AiGatewayModelGroupBinding } from "./AiGatewayModelGroupBinding";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes used to create an AI Gateway model group.
 */
export class AiGatewayModelGroupCreateAttributes {
  /**
   * Whether fast mode is allowed for models and routing rules in the group.
   */
  "allowFastMode"?: boolean;
  /**
   * Optional initial model-group access bindings.
   */
  "bindings"?: Array<AiGatewayModelGroupBinding>;
  /**
   * Optional time when the model group stops granting access, for a time-limited trial. Must be in the
   * future. Stored in UTC at whole-second precision. Omit for a model group that never expires.
   */
  "expiresAt"?: Date;
  /**
   * Maximum reasoning level permitted by a model group.
   */
  "maxReasoningLevel"?: AiGatewayMaxReasoningLevel;
  /**
   * Model catalog IDs to select. New selections require provider View.
   */
  "modelIds"?: Array<Int64>;
  /**
   * Human-readable resource name.
   */
  "name": string;
  /**
   * Explicit provider selections, including current and future models. Replaces visible selections and preserves saved hidden selections. Omit to preserve the complete selection; an empty array clears only visible selections. Null is invalid. New selections require provider View.
   */
  "providerIds"?: Array<Int64>;
  /**
   * Organization-unique routing rule slugs, such as coding-route.
   */
  "routingRuleSlugs"?: Array<string>;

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
    allowFastMode: {
      baseName: "allow_fast_mode",
      type: "boolean",
    },
    bindings: {
      baseName: "bindings",
      type: "Array<AiGatewayModelGroupBinding>",
    },
    expiresAt: {
      baseName: "expires_at",
      type: "Date",
      format: "date-time",
    },
    maxReasoningLevel: {
      baseName: "max_reasoning_level",
      type: "AiGatewayMaxReasoningLevel",
    },
    modelIds: {
      baseName: "model_ids",
      type: "Array<number>",
      format: "int64",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    providerIds: {
      baseName: "provider_ids",
      type: "Array<number>",
      format: "int64",
    },
    routingRuleSlugs: {
      baseName: "routing_rule_slugs",
      type: "Array<string>",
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
    return AiGatewayModelGroupCreateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
