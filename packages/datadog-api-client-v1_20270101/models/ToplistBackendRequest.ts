/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FormattedScalarFormulaRequest } from "./FormattedScalarFormulaRequest";
import { ToplistBackendRequestApmQuery } from "./ToplistBackendRequestApmQuery";
import { ToplistBackendRequestAuditQuery } from "./ToplistBackendRequestAuditQuery";
import { ToplistBackendRequestEventQuery } from "./ToplistBackendRequestEventQuery";
import { ToplistBackendRequestLogQuery } from "./ToplistBackendRequestLogQuery";
import { ToplistBackendRequestNetworkQuery } from "./ToplistBackendRequestNetworkQuery";
import { ToplistBackendRequestProcessQuery } from "./ToplistBackendRequestProcessQuery";
import { ToplistBackendRequestProfileMetricsQuery } from "./ToplistBackendRequestProfileMetricsQuery";
import { ToplistBackendRequestQ } from "./ToplistBackendRequestQ";
import { ToplistBackendRequestRumQuery } from "./ToplistBackendRequestRumQuery";
import { ToplistBackendRequestSecurityQuery } from "./ToplistBackendRequestSecurityQuery";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Toplist Backend Request.
 */

export type ToplistBackendRequest =
  | FormattedScalarFormulaRequest
  | ToplistBackendRequestQ
  | ToplistBackendRequestLogQuery
  | ToplistBackendRequestApmQuery
  | ToplistBackendRequestNetworkQuery
  | ToplistBackendRequestRumQuery
  | ToplistBackendRequestSecurityQuery
  | ToplistBackendRequestEventQuery
  | ToplistBackendRequestProfileMetricsQuery
  | ToplistBackendRequestAuditQuery
  | ToplistBackendRequestProcessQuery
  | UnparsedObject;
