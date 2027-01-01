/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GeomapBackendPointsRequestDataProjection } from "./GeomapBackendPointsRequestDataProjection";
import { GeomapBackendPointsRequestNetworkDevicesGeomap } from "./GeomapBackendPointsRequestNetworkDevicesGeomap";
import { GeomapBackendPointsRequestVariant1 } from "./GeomapBackendPointsRequestVariant1";
import { GeomapBackendPointsRequestVariant2 } from "./GeomapBackendPointsRequestVariant2";
import { GeomapBackendPointsRequestVariant3 } from "./GeomapBackendPointsRequestVariant3";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Geomap Backend Points Request.
 */

export type GeomapBackendPointsRequest =
  | GeomapBackendPointsRequestVariant1
  | GeomapBackendPointsRequestVariant2
  | GeomapBackendPointsRequestVariant3
  | GeomapBackendPointsRequestNetworkDevicesGeomap
  | GeomapBackendPointsRequestDataProjection
  | UnparsedObject;
