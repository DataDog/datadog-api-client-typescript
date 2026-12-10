/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FeatureFlagAPIErrorResponse } from "./FeatureFlagAPIErrorResponse";
import { FeatureFlagJSONAPIErrorResponse } from "./FeatureFlagJSONAPIErrorResponse";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * A permission error. A request that fails the route permission check returns error messages. A request that fails a feature flag permission check in the service returns JSON:API error objects.
 */

export type FeatureFlagForbiddenResponse =
  | FeatureFlagAPIErrorResponse
  | FeatureFlagJSONAPIErrorResponse
  | UnparsedObject;
