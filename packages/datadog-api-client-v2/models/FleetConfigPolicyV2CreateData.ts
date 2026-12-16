/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FleetConfigPolicyV2CreateAttributes } from "./FleetConfigPolicyV2CreateAttributes";
import { FleetConfigPolicyV2ResourceType } from "./FleetConfigPolicyV2ResourceType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Configuration policy payload for a create request.
 */
export class FleetConfigPolicyV2CreateData {
  /**
   * Attributes for creating a configuration policy.
   */
  "attributes": FleetConfigPolicyV2CreateAttributes;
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
      type: "FleetConfigPolicyV2CreateAttributes",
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
    return FleetConfigPolicyV2CreateData.attributeTypeMap;
  }

  public constructor() {}
}
