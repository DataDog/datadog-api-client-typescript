/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SloMeasureEnum } from "./SloMeasureEnum";
import { SloMeasureEvents } from "./SloMeasureEvents";
import { SloMeasureMinutes } from "./SloMeasureMinutes";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Which kind of measurement to compute for the SLO over time.
 * Each of these is a different way of understanding the status of the SLO history
 */

export type SloMeasure =
  | SloMeasureEnum
  | SloMeasureEvents
  | SloMeasureMinutes
  | UnparsedObject;
