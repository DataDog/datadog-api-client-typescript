/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TextFormatReplaceAll } from "./TextFormatReplaceAll";
import { TextFormatReplaceSubstring } from "./TextFormatReplaceSubstring";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Text replacement rule for widget labels.
 */

export type TextFormatReplace =
  | TextFormatReplaceSubstring
  | TextFormatReplaceAll
  | UnparsedObject;
