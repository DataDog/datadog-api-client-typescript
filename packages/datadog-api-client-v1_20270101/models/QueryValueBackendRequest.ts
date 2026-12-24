/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { QueryValueBackendRequestApmQuery } from "./QueryValueBackendRequestApmQuery";
import { QueryValueBackendRequestAuditQuery } from "./QueryValueBackendRequestAuditQuery";
import { QueryValueBackendRequestEventQuery } from "./QueryValueBackendRequestEventQuery";
import { QueryValueBackendRequestFormula } from "./QueryValueBackendRequestFormula";
import { QueryValueBackendRequestLogQuery } from "./QueryValueBackendRequestLogQuery";
import { QueryValueBackendRequestNetworkQuery } from "./QueryValueBackendRequestNetworkQuery";
import { QueryValueBackendRequestProfileMetricsQuery } from "./QueryValueBackendRequestProfileMetricsQuery";
import { QueryValueBackendRequestQ } from "./QueryValueBackendRequestQ";
import { QueryValueBackendRequestRumQuery } from "./QueryValueBackendRequestRumQuery";
import { QueryValueBackendRequestSecurityQuery } from "./QueryValueBackendRequestSecurityQuery";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Query Value Backend Request.
 */

export type QueryValueBackendRequest =
  | QueryValueBackendRequestFormula
  | QueryValueBackendRequestQ
  | QueryValueBackendRequestLogQuery
  | QueryValueBackendRequestApmQuery
  | QueryValueBackendRequestNetworkQuery
  | QueryValueBackendRequestRumQuery
  | QueryValueBackendRequestSecurityQuery
  | QueryValueBackendRequestEventQuery
  | QueryValueBackendRequestProfileMetricsQuery
  | QueryValueBackendRequestAuditQuery
  | UnparsedObject;
