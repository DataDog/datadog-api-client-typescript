/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CustomTopologyMapNodeDimensionEnum } from "./CustomTopologyMapNodeDimensionEnum";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Slot in the node where the value will go.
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
 * All dimensions must be unique.
 *
 * If several dataset rows project onto the same (non-id) dimension, the last
 * non-null value wins.
 */

export type CustomTopologyMapNodeDimension =
  | CustomTopologyMapNodeDimensionEnum
  | string
  | UnparsedObject;
