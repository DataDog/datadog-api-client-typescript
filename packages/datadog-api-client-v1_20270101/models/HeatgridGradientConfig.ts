/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { HeatgridGradientConfigGradient } from "./HeatgridGradientConfigGradient";
import { HeatgridGradientConfigGradient2 } from "./HeatgridGradientConfigGradient2";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Continuous-gradient color configuration.
 *
 * `source: 'preset'` means "use the default colors and stop configuration
 * of the named palette." `source: 'custom'` materializes the stops in the
 * tile-def directly.
 */

export type HeatgridGradientConfig =
  | HeatgridGradientConfigGradient
  | HeatgridGradientConfigGradient2
  | UnparsedObject;
