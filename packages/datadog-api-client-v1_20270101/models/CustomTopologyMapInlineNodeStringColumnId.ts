/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Column ID. Must be unique across the whole data table.
 *
 * - 'title': bolded text at the top of the node.
 * - 'subtitle': smaller text directly below the title.
 */

export type CustomTopologyMapInlineNodeStringColumnId =
  | typeof TITLE
  | typeof SUBTITLE
  | UnparsedObject;
export const TITLE = "title";
export const SUBTITLE = "subtitle";
