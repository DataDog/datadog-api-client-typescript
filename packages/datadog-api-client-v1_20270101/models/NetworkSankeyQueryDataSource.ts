/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Network data sources, used in NDM and CNM products respectively
 */

export type NetworkSankeyQueryDataSource =
  | typeof NETWORK
  | typeof NETWORK_DEVICE_FLOWS
  | UnparsedObject;
export const NETWORK = "network";
export const NETWORK_DEVICE_FLOWS = "network_device_flows";
