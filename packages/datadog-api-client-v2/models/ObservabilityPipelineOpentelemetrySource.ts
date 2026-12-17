/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ObservabilityPipelineMtlsServerTlsWithClientIdentity } from "./ObservabilityPipelineMtlsServerTlsWithClientIdentity";
import { ObservabilityPipelineOpentelemetrySourceHttp } from "./ObservabilityPipelineOpentelemetrySourceHttp";
import { ObservabilityPipelineOpentelemetrySourceType } from "./ObservabilityPipelineOpentelemetrySourceType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The `opentelemetry` source receives telemetry data using the OpenTelemetry Protocol (OTLP) over gRPC and HTTP.
 *
 * **Supported pipeline types:** logs, metrics, traces
 */
export class ObservabilityPipelineOpentelemetrySource {
  /**
   * Environment variable name containing the gRPC server address for receiving OTLP data. Must be a valid environment variable name (alphanumeric characters and underscores only).
   */
  "grpcAddressKey"?: string;
  /**
   * Settings for the HTTP listener of the `opentelemetry` source. Only supported in logs pipelines;
   * does not apply to OTLP over gRPC. Requires Observability Pipelines Worker 2.27.0 or later.
   */
  "http"?: ObservabilityPipelineOpentelemetrySourceHttp;
  /**
   * Environment variable name containing the HTTP server address for receiving OTLP data. Must be a valid environment variable name (alphanumeric characters and underscores only).
   */
  "httpAddressKey"?: string;
  /**
   * The unique identifier for this component. Used in other parts of the pipeline to reference this component (for example, as the `input` to downstream components).
   */
  "id": string;
  /**
   * Configuration for enabling TLS encryption between the pipeline component and external connecting clients, or mutual TLS when `verify_certificate` is `true`. Mutual TLS also enables an optional allowlist of client certificate identities.
   */
  "tls"?: ObservabilityPipelineMtlsServerTlsWithClientIdentity;
  /**
   * The source type. The value should always be `opentelemetry`.
   */
  "type": ObservabilityPipelineOpentelemetrySourceType;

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
    grpcAddressKey: {
      baseName: "grpc_address_key",
      type: "string",
    },
    http: {
      baseName: "http",
      type: "ObservabilityPipelineOpentelemetrySourceHttp",
    },
    httpAddressKey: {
      baseName: "http_address_key",
      type: "string",
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    tls: {
      baseName: "tls",
      type: "ObservabilityPipelineMtlsServerTlsWithClientIdentity",
    },
    type: {
      baseName: "type",
      type: "ObservabilityPipelineOpentelemetrySourceType",
      required: true,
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
    return ObservabilityPipelineOpentelemetrySource.attributeTypeMap;
  }

  public constructor() {}
}
