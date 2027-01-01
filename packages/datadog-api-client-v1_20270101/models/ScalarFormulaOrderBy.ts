/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FormulaOrderByFormulaIndex } from "./FormulaOrderByFormulaIndex";
import { FormulaOrderByGroup } from "./FormulaOrderByGroup";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * One column to sort a scalar request's rows by: a group-by tag column by `name`, or a formula by its zero-based `index`
 */

export type ScalarFormulaOrderBy =
  | FormulaOrderByGroup
  | FormulaOrderByFormulaIndex
  | UnparsedObject;
