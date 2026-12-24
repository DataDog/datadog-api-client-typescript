/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CustomTopologyMapInlineNodeColumn } from "./CustomTopologyMapInlineNodeColumn";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Custom Topology Map Inline Nodes Data.
 */
export class CustomTopologyMapInlineNodesData {
  /**
   * Tabular data describing each node, in columnar storage:
   *
   *     +-----------+
   *     | title     |
   *     | subtitle  |
   *     +-----------|
   *     | values[0] |
   *     | values[1] |
   *     | ...       |
   *     +-----------+
   *
   * - `id` (required, string): node identity.
   * - `title` (string): node label.
   * - `subtitle` (string): node sub-label.
   * - `values[0]`, `values[1]`, … (scalar): positional value slots.
   *
   * As a special case, columns: [] is allowed and means, "no nodes".
   */
  "columns": Array<CustomTopologyMapInlineNodeColumn>;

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
      type: "Array<CustomTopologyMapInlineNodeColumn>",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return CustomTopologyMapInlineNodesData.attributeTypeMap;
  }

  public constructor() {}
}
