/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CustomTopologyMapInlineNodeStringColumnId } from "./CustomTopologyMapInlineNodeStringColumnId";
import { CustomTopologyMapInlineStringColumnKind } from "./CustomTopologyMapInlineStringColumnKind";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Title/subtitle column of a table containing nodes.
 */
export class CustomTopologyMapInlineNodeStringColumn {
  /**
   * Column ID. Must be unique across the whole data table.
   *
   * - 'title': bolded text at the top of the node.
   * - 'subtitle': smaller text directly below the title.
   */
  "id": CustomTopologyMapInlineNodeStringColumnId;
  /**
   * String column kind discriminator for custom topology map columns.
   */
  "kind": CustomTopologyMapInlineStringColumnKind;
  /**
   * Text to put in nodes.
   *
   * When null:
   *
   * - 'title': the node's title is its 'id'
   * - 'subtitle': the node has no subtitle
   */
  "values": Array<string | null>;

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
      type: "CustomTopologyMapInlineNodeStringColumnId",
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
    return CustomTopologyMapInlineNodeStringColumn.attributeTypeMap;
  }

  public constructor() {}
}
