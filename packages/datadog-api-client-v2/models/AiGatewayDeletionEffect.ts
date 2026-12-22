/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { AiGatewayDeletionEffectAction } from "./AiGatewayDeletionEffectAction";
import { AiGatewayDeletionEffectKind } from "./AiGatewayDeletionEffectKind";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A saved resource the caller can view and how deletion will affect it.
 */
export class AiGatewayDeletionEffect {
  /**
   * Change applied to the affected resource on confirmation.
   */
  "action": AiGatewayDeletionEffectAction;
  /**
   * Explanation of the change.
   */
  "detail": string;
  /**
   * Resource link identifier. Routes use their slug.
   */
  "id": string;
  /**
   * Kind of resource affected by deletion.
   */
  "kind": AiGatewayDeletionEffectKind;
  /**
   * Display label.
   */
  "name": string;
  /**
   * Stable numeric identifier for looking up a visible route's editors.
   */
  "resourceId"?: string;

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
    action: {
      baseName: "action",
      type: "AiGatewayDeletionEffectAction",
      required: true,
    },
    detail: {
      baseName: "detail",
      type: "string",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    kind: {
      baseName: "kind",
      type: "AiGatewayDeletionEffectKind",
      required: true,
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    resourceId: {
      baseName: "resource_id",
      type: "string",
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
    return AiGatewayDeletionEffect.attributeTypeMap;
  }

  public constructor() {}
}
