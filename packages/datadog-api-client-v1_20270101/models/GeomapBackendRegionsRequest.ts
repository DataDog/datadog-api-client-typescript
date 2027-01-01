/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GeomapBackendRegionsRequestApmQuery } from "./GeomapBackendRegionsRequestApmQuery";
import { GeomapBackendRegionsRequestAuditQuery } from "./GeomapBackendRegionsRequestAuditQuery";
import { GeomapBackendRegionsRequestEventQuery } from "./GeomapBackendRegionsRequestEventQuery";
import { GeomapBackendRegionsRequestFormula } from "./GeomapBackendRegionsRequestFormula";
import { GeomapBackendRegionsRequestLogQuery } from "./GeomapBackendRegionsRequestLogQuery";
import { GeomapBackendRegionsRequestNetworkQuery } from "./GeomapBackendRegionsRequestNetworkQuery";
import { GeomapBackendRegionsRequestProfileMetricsQuery } from "./GeomapBackendRegionsRequestProfileMetricsQuery";
import { GeomapBackendRegionsRequestQ } from "./GeomapBackendRegionsRequestQ";
import { GeomapBackendRegionsRequestRumQuery } from "./GeomapBackendRegionsRequestRumQuery";
import { GeomapBackendRegionsRequestSecurityQuery } from "./GeomapBackendRegionsRequestSecurityQuery";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The backend does not allow `text_formats` on regions requests.
 */

export type GeomapBackendRegionsRequest =
  | GeomapBackendRegionsRequestFormula
  | GeomapBackendRegionsRequestQ
  | GeomapBackendRegionsRequestLogQuery
  | GeomapBackendRegionsRequestApmQuery
  | GeomapBackendRegionsRequestNetworkQuery
  | GeomapBackendRegionsRequestRumQuery
  | GeomapBackendRegionsRequestSecurityQuery
  | GeomapBackendRegionsRequestEventQuery
  | GeomapBackendRegionsRequestProfileMetricsQuery
  | GeomapBackendRegionsRequestAuditQuery
  | UnparsedObject;
