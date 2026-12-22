/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TeamRemappingAttributes } from "./TeamRemappingAttributes";
import { TeamRemappingType } from "./TeamRemappingType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A team handle remapping resource.
 */
export class TeamRemapping {
  /**
   * Attributes of a team handle remapping.
   */
  "attributes": TeamRemappingAttributes;
  /**
   * UUID of the team remapping.
   */
  "id": string;
  /**
   * Team remapping resource type.
   */
  "type": TeamRemappingType;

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
      type: "TeamRemappingAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
      format: "uuid",
    },
    type: {
      baseName: "type",
      type: "TeamRemappingType",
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
    return TeamRemapping.attributeTypeMap;
  }

  public constructor() {}
}
