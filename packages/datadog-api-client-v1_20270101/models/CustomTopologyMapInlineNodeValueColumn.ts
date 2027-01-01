/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CustomTopologyMapInlineNodeValueColumnKind } from "./CustomTopologyMapInlineNodeValueColumnKind";
import { CustomTopologyMapInlineNodeValueColumnMeta } from "./CustomTopologyMapInlineNodeValueColumnMeta";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Value column of a table containing nodes.
 *
 * Each non-null value will be displayed in its node, in the order
 * determined by column `id`.
 */
export class CustomTopologyMapInlineNodeValueColumn {
  /**
   * Name of a positional value slot in a Custom Topology Map node:
   * `values[0]`, `values[1]`, ….
   */
  "id": string;
  /**
   * Kind discriminator.
   */
  "kind": CustomTopologyMapInlineNodeValueColumnKind;
  /**
   * Custom Topology Map Inline Node Value Column Meta.
   */
  "meta"?: CustomTopologyMapInlineNodeValueColumnMeta;
  /**
   * Value to display.
   *
   * When null, we skip displaying.
   */
  "values": Array<number | null>;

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
      type: "string",
      required: true,
    },
    kind: {
      baseName: "kind",
      type: "CustomTopologyMapInlineNodeValueColumnKind",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "CustomTopologyMapInlineNodeValueColumnMeta",
    },
    values: {
      baseName: "values",
      type: "Array<number>",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return CustomTopologyMapInlineNodeValueColumn.attributeTypeMap;
  }

  public constructor() {}
}
