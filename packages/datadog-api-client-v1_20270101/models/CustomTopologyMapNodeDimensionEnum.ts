/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Custom Topology Map Node Dimension Enum.
 */

export type CustomTopologyMapNodeDimensionEnum =
  | typeof ID
  | typeof TITLE
  | typeof SUBTITLE
  | UnparsedObject;
export const ID = "id";
export const TITLE = "title";
export const SUBTITLE = "subtitle";
