/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { LogStreamWidgetDefinitionType } from "./LogStreamWidgetDefinitionType";
import { MessageDisplay } from "./MessageDisplay";
import { SortPair } from "./SortPair";
import { StorageType } from "./StorageType";
import { WidgetTextAlign } from "./WidgetTextAlign";
import { WidgetTime } from "./WidgetTime";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The Log Stream displays a log flow matching the defined query.
 */
export class LogStreamWidgetDefinition {
  /**
   * Columns to display.
   */
  "columns"?: Array<string>;
  /**
   * Source organization UUIDs for cross-organization queries.
   */
  "crossOrgUuids"?: Array<string>;
  /**
   * The description of the widget.
   */
  "description"?: string;
  /**
   * An array of index names to query in the stream. Use [] to query all indexes at once.
   */
  "indexes"?: Array<string>;
  /**
   * Message Display.
   */
  "messageDisplay"?: MessageDisplay;
  /**
   * Optional free-form notes associated with the widget.
   */
  "notes"?: string;
  /**
   * Query.
   */
  "query"?: string;
  /**
   * Show date column.
   */
  "showDateColumn"?: boolean;
  /**
   * Show message column.
   */
  "showMessageColumn"?: boolean;
  /**
   * Sort Pair.
   */
  "sort"?: SortPair;
  /**
   * Storage Type.
   */
  "storage"?: StorageType;
  /**
   * Widget Time.
   */
  "time"?: WidgetTime;
  /**
   * Title of the widget.
   */
  "title"?: string;
  /**
   * Widget Text Align.
   */
  "titleAlign"?: WidgetTextAlign;
  /**
   * Size of the title.
   */
  "titleSize"?: string;
  /**
   * Type discriminator.
   */
  "type": LogStreamWidgetDefinitionType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    columns: {
      baseName: "columns",
      type: "Array<string>",
    },
    crossOrgUuids: {
      baseName: "cross_org_uuids",
      type: "Array<string>",
    },
    description: {
      baseName: "description",
      type: "string",
    },
    indexes: {
      baseName: "indexes",
      type: "Array<string>",
    },
    messageDisplay: {
      baseName: "message_display",
      type: "MessageDisplay",
    },
    notes: {
      baseName: "notes",
      type: "string",
    },
    query: {
      baseName: "query",
      type: "string",
    },
    showDateColumn: {
      baseName: "show_date_column",
      type: "boolean",
    },
    showMessageColumn: {
      baseName: "show_message_column",
      type: "boolean",
    },
    sort: {
      baseName: "sort",
      type: "SortPair",
    },
    storage: {
      baseName: "storage",
      type: "StorageType",
    },
    time: {
      baseName: "time",
      type: "WidgetTime",
    },
    title: {
      baseName: "title",
      type: "string",
    },
    titleAlign: {
      baseName: "title_align",
      type: "WidgetTextAlign",
    },
    titleSize: {
      baseName: "title_size",
      type: "string",
    },
    type: {
      baseName: "type",
      type: "LogStreamWidgetDefinitionType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return LogStreamWidgetDefinition.attributeTypeMap;
  }

  public constructor() {}
}
