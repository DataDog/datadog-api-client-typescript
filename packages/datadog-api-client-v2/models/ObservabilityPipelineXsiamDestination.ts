/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ObservabilityPipelineBufferOptions } from "./ObservabilityPipelineBufferOptions";
import { ObservabilityPipelineTls } from "./ObservabilityPipelineTls";
import { ObservabilityPipelineXsiamDestinationCompression } from "./ObservabilityPipelineXsiamDestinationCompression";
import { ObservabilityPipelineXsiamDestinationEncoding } from "./ObservabilityPipelineXsiamDestinationEncoding";
import { ObservabilityPipelineXsiamDestinationType } from "./ObservabilityPipelineXsiamDestinationType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The `xsiam` destination sends logs to Palo Alto Cortex XSIAM through its HTTP collector.
 *
 * **Supported pipeline types:** logs
 */
export class ObservabilityPipelineXsiamDestination {
  /**
   * Configuration for buffer settings on destination components.
   */
  "buffer"?: ObservabilityPipelineBufferOptions;
  /**
   * Compression configuration for log events. Supports `gzip` and `zlib`.
   */
  "compression"?: ObservabilityPipelineXsiamDestinationCompression;
  /**
   * XSIAM source identifier used when the event field set in `source_identifier_field` is absent.
   * Use it when the incoming logs belong to one known source type.
   */
  "defaultSourceIdentifier"?: string;
  /**
   * Encoding format for log events.
   */
  "encoding": ObservabilityPipelineXsiamDestinationEncoding;
  /**
   * Name of the environment variable or secret that holds the XSIAM HTTP collector endpoint URL.
   */
  "endpointUrlKey"?: string;
  /**
   * The unique identifier for this component.
   */
  "id": string;
  /**
   * A list of component IDs whose output is used as the `input` for this component.
   */
  "inputs": Array<string>;
  /**
   * The name of the event field that holds the XSIAM source identifier.
   * Its value is sent in the `Source-Identifier` HTTP header of each request.
   */
  "sourceIdentifierField": string;
  /**
   * Configuration for enabling TLS encryption between the pipeline component and external services.
   */
  "tls"?: ObservabilityPipelineTls;
  /**
   * Name of the environment variable or secret that holds the XSIAM authentication token.
   */
  "tokenKey"?: string;
  /**
   * The destination type. The value should always be `xsiam`.
   */
  "type": ObservabilityPipelineXsiamDestinationType;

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
    buffer: {
      baseName: "buffer",
      type: "ObservabilityPipelineBufferOptions",
    },
    compression: {
      baseName: "compression",
      type: "ObservabilityPipelineXsiamDestinationCompression",
    },
    defaultSourceIdentifier: {
      baseName: "default_source_identifier",
      type: "string",
    },
    encoding: {
      baseName: "encoding",
      type: "ObservabilityPipelineXsiamDestinationEncoding",
      required: true,
    },
    endpointUrlKey: {
      baseName: "endpoint_url_key",
      type: "string",
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    inputs: {
      baseName: "inputs",
      type: "Array<string>",
      required: true,
    },
    sourceIdentifierField: {
      baseName: "source_identifier_field",
      type: "string",
      required: true,
    },
    tls: {
      baseName: "tls",
      type: "ObservabilityPipelineTls",
    },
    tokenKey: {
      baseName: "token_key",
      type: "string",
    },
    type: {
      baseName: "type",
      type: "ObservabilityPipelineXsiamDestinationType",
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
    return ObservabilityPipelineXsiamDestination.attributeTypeMap;
  }

  public constructor() {}
}
