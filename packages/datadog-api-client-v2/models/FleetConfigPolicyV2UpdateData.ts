/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FleetConfigPolicyV2ResourceType } from "./FleetConfigPolicyV2ResourceType";
import { FleetConfigPolicyV2UpdateAttributes } from "./FleetConfigPolicyV2UpdateAttributes";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Configuration policy payload for a replace request.
 */
export class FleetConfigPolicyV2UpdateData {
  /**
   * Full set of mutable attributes for replacing a configuration policy. Omitted optional fields
   * reset to their defaults.
   */
  "attributes": FleetConfigPolicyV2UpdateAttributes;
  /**
   * Optional policy ID. If supplied, it must match the path `id` or the server returns `400`.
   */
  "id"?: string;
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
      type: "FleetConfigPolicyV2UpdateAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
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
    return FleetConfigPolicyV2UpdateData.attributeTypeMap;
  }

  public constructor() {}
}
