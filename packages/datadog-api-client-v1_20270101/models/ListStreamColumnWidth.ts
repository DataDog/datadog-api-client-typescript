/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ListStreamColumnDefaultWidthLiteral } from "./ListStreamColumnDefaultWidthLiteral";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Column width configuration for list stream widgets.
 */

export type ListStreamColumnWidth =
  | number
  | ListStreamColumnDefaultWidthLiteral
  | UnparsedObject;
