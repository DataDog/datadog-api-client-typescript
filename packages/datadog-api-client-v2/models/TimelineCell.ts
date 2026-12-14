/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TimelineCellAuthor } from "./TimelineCellAuthor";
import { TimelineCellContent } from "./TimelineCellContent";
import { TimelineCellType } from "./TimelineCellType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of a timeline cell, representing a single event in a work item's chronological activity log (for example, a comment, status change, or assignment update).
 */
export class TimelineCell {
  /**
   * The author of the timeline cell. Currently only user authors are supported.
   */
  "author"?: TimelineCellAuthor;
  /**
   * The content payload of a timeline cell, varying by cell type. Cell types without a typed payload do not match any of these schemas, so strictly typed clients receive their `cell_content` unparsed.
   */
  "cellContent"?: TimelineCellContent;
  /**
   * Timestamp of when the cell was created
   */
  "createdAt"?: Date;
  /**
   * Timestamp of when the cell was deleted
   */
  "deletedAt"?: Date;
  /**
   * Timestamp of when the cell was last modified
   */
  "modifiedAt"?: Date;
  /**
   * The type of the timeline event. `COMMENT` cells carry a comment message, `CASE_CREATED` the work item's initial fields, `CASE_LIFECYCLE` a status change, `ATTRIBUTE_UPDATE` and `CUSTOM_ATTRIBUTE_UPDATED` a field change. The other types have no typed content, so strictly typed clients receive their `cell_content` unparsed.
   */
  "type"?: TimelineCellType;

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
    author: {
      baseName: "author",
      type: "TimelineCellAuthor",
    },
    cellContent: {
      baseName: "cell_content",
      type: "TimelineCellContent",
    },
    createdAt: {
      baseName: "created_at",
      type: "Date",
      format: "date-time",
    },
    deletedAt: {
      baseName: "deleted_at",
      type: "Date",
      format: "date-time",
    },
    modifiedAt: {
      baseName: "modified_at",
      type: "Date",
      format: "date-time",
    },
    type: {
      baseName: "type",
      type: "TimelineCellType",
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
    return TimelineCell.attributeTypeMap;
  }

  public constructor() {}
}
