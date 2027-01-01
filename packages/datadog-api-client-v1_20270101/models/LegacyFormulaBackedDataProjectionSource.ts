/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Sources accepted by the legacy point and scatter data-projection request shape. The shared
 * editor and point-fetch path require Formula-compatible event sources; native Advanced Query
 * projection requests are modeled separately where supported.
 */

export type LegacyFormulaBackedDataProjectionSource =
  | typeof EVENTS
  | typeof LOGS
  | typeof RUM
  | typeof SYNTHETICS_TEST_RUNS
  | typeof PRODUCT_ANALYTICS
  | typeof NETWORK
  | typeof NETWORK_DEVICE_FLOWS
  | typeof SECURITY_FINDINGS
  | typeof SECURITY_SIGNALS
  | typeof CI_PIPELINES
  | typeof DATABASE_QUERIES
  | typeof LLM_OBSERVABILITY
  | typeof SPANS
  | typeof ERRORS
  | typeof AI_USAGE
  | typeof CI_TESTS
  | typeof SECURITY_RUNTIME
  | UnparsedObject;
export const EVENTS = "events";
export const LOGS = "logs";
export const RUM = "rum";
export const SYNTHETICS_TEST_RUNS = "synthetics_test_runs";
export const PRODUCT_ANALYTICS = "product_analytics";
export const NETWORK = "network";
export const NETWORK_DEVICE_FLOWS = "network_device_flows";
export const SECURITY_FINDINGS = "security_findings";
export const SECURITY_SIGNALS = "security_signals";
export const CI_PIPELINES = "ci_pipelines";
export const DATABASE_QUERIES = "database_queries";
export const LLM_OBSERVABILITY = "llm_observability";
export const SPANS = "spans";
export const ERRORS = "errors";
export const AI_USAGE = "ai_usage";
export const CI_TESTS = "ci_tests";
export const SECURITY_RUNTIME = "security_runtime";
