/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The user who created the notebook folder.
 */
export class FolderAuthor {
  /**
   * Whether the user is disabled.
   */
  "disabled": boolean | null;
  /**
   * The user's email address.
   */
  "email": string | null;
  /**
   * The user's handle.
   */
  "handle": string | null;
  /**
   * The URL of the user's icon.
   */
  "icon": string | null;
  /**
   * The numeric user ID.
   */
  "id": Int64 | null;
  /**
   * The user's display name.
   */
  "name": string | null;
  /**
   * The user's title.
   */
  "title": string | null;
  /**
   * The user UUID.
   */
  "uuid": string | null;
  /**
   * Whether the user is verified.
   */
  "verified": boolean | null;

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
    disabled: {
      baseName: "disabled",
      type: "boolean",
      required: true,
    },
    email: {
      baseName: "email",
      type: "string",
      required: true,
    },
    handle: {
      baseName: "handle",
      type: "string",
      required: true,
    },
    icon: {
      baseName: "icon",
      type: "string",
      required: true,
    },
    id: {
      baseName: "id",
      type: "number",
      required: true,
      format: "int64",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    title: {
      baseName: "title",
      type: "string",
      required: true,
    },
    uuid: {
      baseName: "uuid",
      type: "string",
      required: true,
      format: "uuid",
    },
    verified: {
      baseName: "verified",
      type: "boolean",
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
    return FolderAuthor.attributeTypeMap;
  }

  public constructor() {}
}
