/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { StandardDashboardBackendWidget } from "./StandardDashboardBackendWidget";
import { WildcardBackendWidget } from "./WildcardBackendWidget";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Dashboard Backend Widget.
 */

export type DashboardBackendWidget =
  | StandardDashboardBackendWidget
  | WildcardBackendWidget
  | UnparsedObject;
