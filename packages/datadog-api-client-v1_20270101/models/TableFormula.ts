/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TableFormulaFormula } from "./TableFormulaFormula";
import { TableFormulaVariant2 } from "./TableFormulaVariant2";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Table Formula.
 */

export type TableFormula =
  | TableFormulaFormula
  | TableFormulaVariant2
  | UnparsedObject;
