/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The lifecycle category of the status. Incidents in a `live` status are ongoing; incidents in a `resolved` or `completed` status are no longer ongoing.
 */

export type IncidentStatusCategory =
  | typeof LIVE
  | typeof RESOLVED
  | typeof COMPLETED
  | UnparsedObject;
export const LIVE = "live";
export const RESOLVED = "resolved";
export const COMPLETED = "completed";
