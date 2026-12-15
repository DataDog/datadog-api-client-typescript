/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Settings for the HTTP listener of the `opentelemetry` source. Only supported in logs pipelines;
 * does not apply to OTLP over gRPC. Requires Observability Pipelines Worker 2.27.0 or later.
 */
export class ObservabilityPipelineOpentelemetrySourceHttp {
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
    headers: {
      baseName: "headers",
      type: "Array<string>",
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
    return ObservabilityPipelineOpentelemetrySourceHttp.attributeTypeMap;
  }

  public constructor() {}
}
