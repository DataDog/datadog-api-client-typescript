/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IssueStreamColumnName } from "./IssueStreamColumnName";
import { ListStreamColumnWidth } from "./ListStreamColumnWidth";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Issue Stream Column.
 */
export class IssueStreamColumn {
  /**
   * Optional human-readable display alias.
   */
  "alias"?: string;
  /**
   * Issue Stream Column Name.
   */
  "field": IssueStreamColumnName;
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
      type: "IssueStreamColumnName",
      required: true,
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
    return IssueStreamColumn.attributeTypeMap;
  }

  public constructor() {}
}
