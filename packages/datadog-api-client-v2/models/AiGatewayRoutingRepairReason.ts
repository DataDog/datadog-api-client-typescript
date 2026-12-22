/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * A route paused with `decision_provider_removed` needs a replacement decision provider. A route paused with `unsupported_ordering` needs a supported routing order. Saving a valid routing configuration resumes the route.
 */

export type AiGatewayRoutingRepairReason =
  | typeof DECISION_PROVIDER_REMOVED
  | typeof UNSUPPORTED_ORDERING
  | UnparsedObject;
export const DECISION_PROVIDER_REMOVED = "decision_provider_removed";
export const UNSUPPORTED_ORDERING = "unsupported_ordering";
