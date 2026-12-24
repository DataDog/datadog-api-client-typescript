/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ListStreamColumnWidth } from "./ListStreamColumnWidth";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Composite Stream Request Column.
 */
export class CompositeStreamRequestColumn {
  /**
   * Optional human-readable display alias.
   */
  "alias"?: string;
  /**
   * Field.
   */
  "field": string;
  /**
   * Source.
   */
  "source"?: string;
  /**
   * Column width configuration for list stream widgets.
   */
  "width": ListStreamColumnWidth;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    alias: {
      baseName: "alias",
      type: "string",
    },
    field: {
      baseName: "field",
      type: "string",
      required: true,
    },
    source: {
      baseName: "source",
      type: "string",
    },
    width: {
      baseName: "width",
      type: "ListStreamColumnWidth",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return CompositeStreamRequestColumn.attributeTypeMap;
  }

  public constructor() {}
}
