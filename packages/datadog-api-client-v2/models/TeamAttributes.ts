/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Team attributes
 */
export class TeamAttributes {
  /**
   * Unicode representation of the avatar for the team, limited to a single grapheme of at most 64 bytes.
   */
  "avatar"?: string;
  /**
   * Banner selection for the team
   */
  "banner"?: Int64;
  /**
   * Creation date of the team
   */
  "createdAt"?: Date;
  /**
   * Free-form markdown description/content for the team's homepage
   */
  "description"?: string;
  /**
   * The team's identifier. Limited to 195 bytes.
   */
  "handle": string;
  /**
   * Collection of handles associated with the team.
   */
  "handles"?: Array<string>;
  /**
   * Collection of hidden modules for the team. Duplicates are removed, then at most 64 modules are allowed.
   */
  "hiddenModules"?: Array<string>;
  /**
   * Whether the team is managed from an external source
   */
  "isManaged"?: boolean;
  /**
   * Whether any user can join the team without an invitation.
   */
  "isOpenMembership"?: boolean;
  /**
   * The number of links belonging to the team
   */
  "linkCount"?: number;
  /**
   * Modification date of the team
   */
  "modifiedAt"?: Date;
  /**
   * The name of the team. Can't be blank.
   */
  "name": string;
  /**
   * The mechanism that created the team, such as `teams_api`, `teams_terraform`, or `teams_ui`.
   * Omitted when unknown.
   */
  "provisionedBy"?: string;
  /**
   * A brief summary of the team, derived from the `description`
   */
  "summary"?: string;
  /**
   * The number of users belonging to the team
   */
  "userCount"?: number;
  /**
   * Collection of visible modules for the team. Duplicates are removed, then at most 64 modules are allowed.
   */
  "visibleModules"?: Array<string>;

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
    avatar: {
      baseName: "avatar",
      type: "string",
    },
    banner: {
      baseName: "banner",
      type: "number",
      format: "int64",
    },
    createdAt: {
      baseName: "created_at",
      type: "Date",
      format: "date-time",
    },
    description: {
      baseName: "description",
      type: "string",
    },
    handle: {
      baseName: "handle",
      type: "string",
      required: true,
    },
    handles: {
      baseName: "handles",
      type: "Array<string>",
    },
    hiddenModules: {
      baseName: "hidden_modules",
      type: "Array<string>",
    },
    isManaged: {
      baseName: "is_managed",
      type: "boolean",
    },
    isOpenMembership: {
      baseName: "is_open_membership",
      type: "boolean",
    },
    linkCount: {
      baseName: "link_count",
      type: "number",
      format: "int32",
    },
    modifiedAt: {
      baseName: "modified_at",
      type: "Date",
      format: "date-time",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    provisionedBy: {
      baseName: "provisioned_by",
      type: "string",
    },
    summary: {
      baseName: "summary",
      type: "string",
    },
    userCount: {
      baseName: "user_count",
      type: "number",
      format: "int32",
    },
    visibleModules: {
      baseName: "visible_modules",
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
    return TeamAttributes.attributeTypeMap;
  }

  public constructor() {}
}
