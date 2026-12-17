/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ObservabilityPipelineClientIdentityWithAllowlistFile } from "./ObservabilityPipelineClientIdentityWithAllowlistFile";
import { ObservabilityPipelineClientIdentityWithInlineAllowlist } from "./ObservabilityPipelineClientIdentityWithInlineAllowlist";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Restricts which clients may connect, based on the identities in their TLS certificate. Checks run during the TLS handshake, after the client certificate chain is validated against `ca_file`, and never relax that validation.
 * Requires `verify_certificate: true` and `ca_file`. Set exactly one of `allowlist_file` or `allowlist`.
 * When `client_identity` is set, the Worker closes each connection after 300 seconds by default, so that clients removed from the allowlist are disconnected. On `splunk_tcp` sources, `max_connection_duration_secs` overrides this default.
 * Requires Observability Pipelines Worker 2.27 or later.
 */

export type ObservabilityPipelineClientIdentity =
  | ObservabilityPipelineClientIdentityWithAllowlistFile
  | ObservabilityPipelineClientIdentityWithInlineAllowlist
  | UnparsedObject;
