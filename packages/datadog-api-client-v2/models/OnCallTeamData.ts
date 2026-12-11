/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { OnCallTeamAttributes } from "./OnCallTeamAttributes";
import { OnCallTeamDataType } from "./OnCallTeamDataType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A team that has On-Call configured.
 */
export class OnCallTeamData {
  /**
   * Attributes of a team that has On-Call configured.
   */
  "attributes": OnCallTeamAttributes;
  /**
   * The team's unique identifier.
   */
  "id": string;
  /**
   * On-Call team resource type.
   */
  "type": OnCallTeamDataType;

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
      type: "OnCallTeamAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "OnCallTeamDataType",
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
    return OnCallTeamData.attributeTypeMap;
  }

  public constructor() {}
}
