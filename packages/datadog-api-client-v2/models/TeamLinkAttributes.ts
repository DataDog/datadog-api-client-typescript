/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Team link attributes. A team can have at most 15 links.
 */
export class TeamLinkAttributes {
  /**
   * The link's label. Can't be blank.
   */
  "label": string;
  /**
   * The link's position, used to sort links for the team
   */
  "position"?: number;
  /**
   * ID of the team the link is associated with
   */
  "teamId"?: string;
  /**
   * The URL for the link. Must use the `http`, `https`, `ftp`, or `ftps` scheme.
   */
  "url": string;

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
    label: {
      baseName: "label",
      type: "string",
      required: true,
    },
    position: {
      baseName: "position",
      type: "number",
      format: "int32",
    },
    teamId: {
      baseName: "team_id",
      type: "string",
    },
    url: {
      baseName: "url",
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
    return TeamLinkAttributes.attributeTypeMap;
  }

  public constructor() {}
}
