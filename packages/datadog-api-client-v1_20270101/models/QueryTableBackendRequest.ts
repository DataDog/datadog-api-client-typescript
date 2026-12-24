/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { QueryTableBackendRequestApmQuery } from "./QueryTableBackendRequestApmQuery";
import { QueryTableBackendRequestApmStatsQuery } from "./QueryTableBackendRequestApmStatsQuery";
import { QueryTableBackendRequestAuditQuery } from "./QueryTableBackendRequestAuditQuery";
import { QueryTableBackendRequestEventQuery } from "./QueryTableBackendRequestEventQuery";
import { QueryTableBackendRequestLogQuery } from "./QueryTableBackendRequestLogQuery";
import { QueryTableBackendRequestNetworkQuery } from "./QueryTableBackendRequestNetworkQuery";
import { QueryTableBackendRequestProfileMetricsQuery } from "./QueryTableBackendRequestProfileMetricsQuery";
import { QueryTableBackendRequestQ } from "./QueryTableBackendRequestQ";
import { QueryTableBackendRequestRumQuery } from "./QueryTableBackendRequestRumQuery";
import { QueryTableBackendRequestSecurityQuery } from "./QueryTableBackendRequestSecurityQuery";
import { QueryTableBackendRequestTableFormula } from "./QueryTableBackendRequestTableFormula";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Query Table Backend Request.
 */

export type QueryTableBackendRequest =
  | QueryTableBackendRequestQ
  | QueryTableBackendRequestLogQuery
  | QueryTableBackendRequestApmQuery
  | QueryTableBackendRequestNetworkQuery
  | QueryTableBackendRequestRumQuery
  | QueryTableBackendRequestSecurityQuery
  | QueryTableBackendRequestEventQuery
  | QueryTableBackendRequestProfileMetricsQuery
  | QueryTableBackendRequestAuditQuery
  | QueryTableBackendRequestApmStatsQuery
  | QueryTableBackendRequestTableFormula
  | UnparsedObject;
