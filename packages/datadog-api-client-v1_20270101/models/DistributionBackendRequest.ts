/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DistributionBackendRequestApmQuery } from "./DistributionBackendRequestApmQuery";
import { DistributionBackendRequestApmStatsQuery } from "./DistributionBackendRequestApmStatsQuery";
import { DistributionBackendRequestAuditQuery } from "./DistributionBackendRequestAuditQuery";
import { DistributionBackendRequestEventQuery } from "./DistributionBackendRequestEventQuery";
import { DistributionBackendRequestFormula } from "./DistributionBackendRequestFormula";
import { DistributionBackendRequestHistogram } from "./DistributionBackendRequestHistogram";
import { DistributionBackendRequestHistogram2 } from "./DistributionBackendRequestHistogram2";
import { DistributionBackendRequestHistogram3 } from "./DistributionBackendRequestHistogram3";
import { DistributionBackendRequestLogQuery } from "./DistributionBackendRequestLogQuery";
import { DistributionBackendRequestNetworkQuery } from "./DistributionBackendRequestNetworkQuery";
import { DistributionBackendRequestProfileMetricsQuery } from "./DistributionBackendRequestProfileMetricsQuery";
import { DistributionBackendRequestRumQuery } from "./DistributionBackendRequestRumQuery";
import { DistributionBackendRequestSecurityQuery } from "./DistributionBackendRequestSecurityQuery";
import { StyledMetricRequest } from "./StyledMetricRequest";
import { StyledMetricsHistogramRequest } from "./StyledMetricsHistogramRequest";
import { StyledProcessRequest } from "./StyledProcessRequest";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Distribution Backend Request.
 */

export type DistributionBackendRequest =
  | DistributionBackendRequestFormula
  | StyledMetricRequest
  | DistributionBackendRequestLogQuery
  | DistributionBackendRequestApmQuery
  | DistributionBackendRequestNetworkQuery
  | DistributionBackendRequestRumQuery
  | DistributionBackendRequestSecurityQuery
  | DistributionBackendRequestEventQuery
  | DistributionBackendRequestProfileMetricsQuery
  | DistributionBackendRequestAuditQuery
  | DistributionBackendRequestApmStatsQuery
  | StyledProcessRequest
  | StyledMetricsHistogramRequest
  | DistributionBackendRequestHistogram
  | DistributionBackendRequestHistogram2
  | DistributionBackendRequestHistogram3
  | UnparsedObject;
