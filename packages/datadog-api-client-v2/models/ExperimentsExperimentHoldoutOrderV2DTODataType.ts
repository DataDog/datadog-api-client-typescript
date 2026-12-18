/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Experiment holdout order resource type.
 */

export type ExperimentsExperimentHoldoutOrderV2DTODataType =
  | typeof EXPERIMENT_HOLDOUT_ORDERS
  | UnparsedObject;
export const EXPERIMENT_HOLDOUT_ORDERS = "experiment-holdout-orders";
