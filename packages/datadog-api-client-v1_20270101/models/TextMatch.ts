/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TextMatchContains } from "./TextMatchContains";
import { TextMatchDoesNotContain } from "./TextMatchDoesNotContain";
import { TextMatchEndsWith } from "./TextMatchEndsWith";
import { TextMatchIs } from "./TextMatchIs";
import { TextMatchIsNot } from "./TextMatchIsNot";
import { TextMatchStartsWith } from "./TextMatchStartsWith";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Text Match.
 */

export type TextMatch =
  | TextMatchIs
  | TextMatchIsNot
  | TextMatchContains
  | TextMatchDoesNotContain
  | TextMatchStartsWith
  | TextMatchEndsWith
  | UnparsedObject;
