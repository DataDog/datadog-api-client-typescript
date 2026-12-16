/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FleetConfigPolicyV2ResourceType } from "./FleetConfigPolicyV2ResourceType";
import { FleetConfigPolicyV2WriteAttributes } from "./FleetConfigPolicyV2WriteAttributes";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Configuration policy resource returned after create or replace.
 */
export class FleetConfigPolicyV2Write {
  /**
   * Attributes of a configuration policy returned after create or replace.
   */
  "attributes": FleetConfigPolicyV2WriteAttributes;
  /**
   * Unique identifier of the configuration policy.
   */
  "id": string;
  /**
   * The type of the configuration policy resource.
   */
  "type": FleetConfigPolicyV2ResourceType;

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
      type: "FleetConfigPolicyV2WriteAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "FleetConfigPolicyV2ResourceType",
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
    return FleetConfigPolicyV2Write.attributeTypeMap;
  }

  public constructor() {}
}
