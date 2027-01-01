/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CustomTopologyMapInlineNodeIdColumnId } from "./CustomTopologyMapInlineNodeIdColumnId";
import { CustomTopologyMapInlineStringColumnKind } from "./CustomTopologyMapInlineStringColumnKind";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * ID column of a table containing nodes.
 *
 * Each value is a node's ID.
 */
export class CustomTopologyMapInlineNodeIdColumn {
  /**
   * Unique identifier.
   */
  "id": CustomTopologyMapInlineNodeIdColumnId;
  /**
   * String column kind discriminator for custom topology map columns.
   */
  "kind": CustomTopologyMapInlineStringColumnKind;
  /**
   * Values.
   */
  "values": Array<string>;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    id: {
      baseName: "id",
      type: "CustomTopologyMapInlineNodeIdColumnId",
      required: true,
    },
    kind: {
      baseName: "kind",
      type: "CustomTopologyMapInlineStringColumnKind",
      required: true,
    },
    values: {
      baseName: "values",
      type: "Array<string>",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return CustomTopologyMapInlineNodeIdColumn.attributeTypeMap;
  }

  public constructor() {}
}
