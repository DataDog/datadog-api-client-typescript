/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ObservabilityPipelineMtlsServerTlsWithClientIdentity } from "./ObservabilityPipelineMtlsServerTlsWithClientIdentity";
import { ObservabilityPipelineSplunkTcpSourceType } from "./ObservabilityPipelineSplunkTcpSourceType";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The `splunk_tcp` source receives logs from a Splunk Universal Forwarder over TCP.
 * TLS is supported for secure transmission.
 *
 * **Supported pipeline types:** logs
 */
export class ObservabilityPipelineSplunkTcpSource {
  /**
   * Name of the environment variable or secret that holds the listen address for the Splunk TCP receiver.
   */
  "addressKey"?: string;
  /**
   * The unique identifier for this component. Used in other parts of the pipeline to reference this component (for example, as the `input` to downstream components).
   */
  "id": string;
  /**
   * Maximum duration, in seconds, that a connection can remain open before it is closed. When unset, connections can remain open indefinitely. With `tls.client_identity` set, it defaults to 300 seconds instead and must be between 30 and 86400 seconds.
   */
  "maxConnectionDurationSecs"?: Int64;
  /**
   * Configuration for enabling TLS encryption between the pipeline component and external connecting clients, or mutual TLS when `verify_certificate` is `true`. Mutual TLS also enables an optional allowlist of client certificate identities.
   */
  "tls"?: ObservabilityPipelineMtlsServerTlsWithClientIdentity;
  /**
   * The source type. Always `splunk_tcp`.
   */
  "type": ObservabilityPipelineSplunkTcpSourceType;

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
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    maxConnectionDurationSecs: {
      baseName: "max_connection_duration_secs",
      type: "number",
      format: "int64",
    },
    tls: {
      baseName: "tls",
      type: "ObservabilityPipelineMtlsServerTlsWithClientIdentity",
    },
    type: {
      baseName: "type",
      type: "ObservabilityPipelineSplunkTcpSourceType",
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
    return ObservabilityPipelineSplunkTcpSource.attributeTypeMap;
  }

  public constructor() {}
}
