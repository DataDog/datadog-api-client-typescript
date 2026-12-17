/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ObservabilityPipelineDecoding } from "./ObservabilityPipelineDecoding";
import { ObservabilityPipelineHttpServerSourceAuthStrategy } from "./ObservabilityPipelineHttpServerSourceAuthStrategy";
import { ObservabilityPipelineHttpServerSourceType } from "./ObservabilityPipelineHttpServerSourceType";
import { ObservabilityPipelineHttpServerSourceValidToken } from "./ObservabilityPipelineHttpServerSourceValidToken";
import { ObservabilityPipelineMtlsServerTlsWithClientIdentity } from "./ObservabilityPipelineMtlsServerTlsWithClientIdentity";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The `http_server` source collects logs over HTTP POST from external services.
 *
 * **Supported pipeline types:** logs
 */
export class ObservabilityPipelineHttpServerSource {
  /**
   * Name of the environment variable or secret that holds the listen address for the HTTP server.
   */
  "addressKey"?: string;
  /**
   * HTTP authentication method.
   */
  "authStrategy": ObservabilityPipelineHttpServerSourceAuthStrategy;
  /**
   * Name of the environment variable or secret that holds a custom header value (used with custom auth strategies).
   */
  "customKey"?: string;
  /**
   * The decoding format used to interpret incoming logs.
   */
  "decoding": ObservabilityPipelineDecoding;
  /**
   * Exact HTTP request header names whose values are copied onto each log event, as top-level fields
   * named after the header. Names are matched case-insensitively. A field that already exists on the
   * event is kept, and a header missing from the request sets its field to `null`.
   *
   * Header values become event data: they are sent to downstream destinations and appear in Live
   * Capture samples. Credential headers, such as `Authorization` and the source's own token headers,
   * are rejected.
   */
  "headers"?: Array<string>;
  /**
   * Unique ID for the HTTP server source.
   */
  "id": string;
  /**
   * Name of the environment variable or secret that holds the password (used when `auth_strategy` is `plain`).
   */
  "passwordKey"?: string;
  /**
   * Configuration for enabling TLS encryption between the pipeline component and external connecting clients, or mutual TLS when `verify_certificate` is `true`. Mutual TLS also enables an optional allowlist of client certificate identities.
   */
  "tls"?: ObservabilityPipelineMtlsServerTlsWithClientIdentity;
  /**
   * The source type. The value should always be `http_server`.
   */
  "type": ObservabilityPipelineHttpServerSourceType;
  /**
   * Name of the environment variable or secret that holds the username (used when `auth_strategy` is `plain`).
   */
  "usernameKey"?: string;
  /**
   * A list of tokens that are accepted for authenticating incoming HTTP requests. When set,
   * the source rejects any request whose token does not match an enabled entry in this list.
   * Cannot be combined with the `plain` auth strategy.
   */
  "validTokens"?: Array<ObservabilityPipelineHttpServerSourceValidToken>;

  /**
   * A container for additional, undeclared properties.
   * This is a holder for any undeclared properties as specified with
   * the 'additionalProperties' keyword in the OAS document.
   */
  "additionalProperties"?: { [key: string]: any };

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    addressKey: {
      baseName: "address_key",
      type: "string",
    },
    authStrategy: {
      baseName: "auth_strategy",
      type: "ObservabilityPipelineHttpServerSourceAuthStrategy",
      required: true,
    },
    customKey: {
      baseName: "custom_key",
      type: "string",
    },
    decoding: {
      baseName: "decoding",
      type: "ObservabilityPipelineDecoding",
      required: true,
    },
    headers: {
      baseName: "headers",
      type: "Array<string>",
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    passwordKey: {
      baseName: "password_key",
      type: "string",
    },
    tls: {
      baseName: "tls",
      type: "ObservabilityPipelineMtlsServerTlsWithClientIdentity",
    },
    type: {
      baseName: "type",
      type: "ObservabilityPipelineHttpServerSourceType",
      required: true,
    },
    usernameKey: {
      baseName: "username_key",
      type: "string",
    },
    validTokens: {
      baseName: "valid_tokens",
      type: "Array<ObservabilityPipelineHttpServerSourceValidToken>",
    },
    additionalProperties: {
      baseName: "additionalProperties",
      type: "{ [key: string]: any; }",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return ObservabilityPipelineHttpServerSource.attributeTypeMap;
  }

  public constructor() {}
}
