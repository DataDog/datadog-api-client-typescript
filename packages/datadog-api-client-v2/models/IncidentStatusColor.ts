/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The color used to display the status.
 */

export type IncidentStatusColor =
  | typeof RED
  | typeof AMBER
  | typeof ORANGE
  | typeof YELLOW
  | typeof GREEN
  | typeof PURPLE
  | typeof GREY
  | UnparsedObject;
export const RED = "red";
export const AMBER = "amber";
export const ORANGE = "orange";
export const YELLOW = "yellow";
export const GREEN = "green";
export const PURPLE = "purple";
export const GREY = "grey";
