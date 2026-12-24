/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Can be used to select specific columns from a result list of data.
 * This is the list of fields (or columns) which we are interested in selecting from each row in the list.
 * Basically this is the projection from a SELECT.
 */
export class ListColumn {
  /**
   * user-defined alias to use for the column in the output table. This allows more flexible data model by enabling joins between columns with different names
   */
  "alias"?: string;
  /**
   * Name of a column in the source table. For event streams, use the event facet path; for tabular datasets, use the table column name.
   */
  "name": string;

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
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return ListColumn.attributeTypeMap;
  }

  public constructor() {}
}
