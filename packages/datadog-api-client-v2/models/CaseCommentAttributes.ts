/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Work item comment attributes
 */
export class CaseCommentAttributes {
  /**
   * Client-specific key-value metadata to store on the created timeline cell.
   */
  "actionMetadata"?: { [key: string]: any };
  /**
   * UUIDs of attachments to link to the comment. The attachments must already be uploaded to the work item.
   */
  "attachmentIds"?: Array<string>;
  /**
   * The comment message. Supports Markdown formatting. The maximum length is 20,000 characters.
   */
  "comment": string;
  /**
   * UUIDs of users mentioned in the comment.
   */
  "mentionedUsersUuids"?: Array<string>;
  /**
   * The UUID of the root timeline cell to reply to. Omit to post a top-level comment. If the target cell's `can_reply` value is `false`, the request returns a `400` error.
   */
  "parentCellId"?: string;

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
    actionMetadata: {
      baseName: "action_metadata",
      type: "{ [key: string]: any; }",
    },
    attachmentIds: {
      baseName: "attachment_ids",
      type: "Array<string>",
    },
    comment: {
      baseName: "comment",
      type: "string",
      required: true,
    },
    mentionedUsersUuids: {
      baseName: "mentioned_users_uuids",
      type: "Array<string>",
    },
    parentCellId: {
      baseName: "parent_cell_id",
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
    return CaseCommentAttributes.attributeTypeMap;
  }

  public constructor() {}
}
