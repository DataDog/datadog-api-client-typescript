import { UnparsedObject } from "@datadog/datadog-api-client-core";

import { FeatureFlagAPIErrorResponse } from "./FeatureFlagAPIErrorResponse";
import { FeatureFlagJSONAPIErrorResponse } from "./FeatureFlagJSONAPIErrorResponse";

/**
 * A permission error. A request that fails the route permission check returns error messages. A request that fails a feature flag permission check in the service returns JSON:API error objects.
 */
export type FeatureFlagForbiddenResponse =
  | FeatureFlagAPIErrorResponse
  | FeatureFlagJSONAPIErrorResponse
  | UnparsedObject;
