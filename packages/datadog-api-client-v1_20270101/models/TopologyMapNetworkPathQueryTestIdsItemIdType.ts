/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Topology Map Network Path Query Test Ids Item Id Type.
 */

export type TopologyMapNetworkPathQueryTestIdsItemIdType =
  | typeof TEST_ID
  | typeof TEST_CONFIG_ID
  | typeof TEST_RESULT_ID
  | typeof ON_DEMAND_TASK_ID
  | UnparsedObject;
export const TEST_ID = "test_id";
export const TEST_CONFIG_ID = "test_config_id";
export const TEST_RESULT_ID = "test_result_id";
export const ON_DEMAND_TASK_ID = "on_demand_task_id";
