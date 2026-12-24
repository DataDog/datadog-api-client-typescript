/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Data source for the query.
 */

export type TopologyMapDataObservabilityLineageQueryDataSource =
  | typeof DATA_OBSERVABILITY_LINEAGE
  | UnparsedObject;
export const DATA_OBSERVABILITY_LINEAGE = "data_observability_lineage";
