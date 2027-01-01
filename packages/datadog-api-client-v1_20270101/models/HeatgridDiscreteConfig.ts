/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { HeatgridDiscreteConfigDiscrete } from "./HeatgridDiscreteConfigDiscrete";
import { HeatgridDiscreteConfigDiscrete2 } from "./HeatgridDiscreteConfigDiscrete2";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Discrete-bin color configuration.
 *
 * See `HeatgridGradientConfig` for the `source` discriminator semantics.
 */

export type HeatgridDiscreteConfig =
  | HeatgridDiscreteConfigDiscrete
  | HeatgridDiscreteConfigDiscrete2
  | UnparsedObject;
