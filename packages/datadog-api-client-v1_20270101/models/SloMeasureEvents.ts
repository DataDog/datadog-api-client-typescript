/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Metric SLOs are measured using a ratio of good events to total events
 * (SLO Status = Good Events / Total Events * 100). For example, let's take a look
 * at an example SLO definition: "99.9% of requests to <my service> return successfully"
 *
 * In this example, 'Good Events' refers to the count of successful requests to the service,
 * and 'Bad Events' refers to the count of failed/error requests to the service.
 */

export type SloMeasureEvents =
  | typeof GOOD_EVENTS
  | typeof BAD_EVENTS
  | UnparsedObject;
export const GOOD_EVENTS = "good_events";
export const BAD_EVENTS = "bad_events";
