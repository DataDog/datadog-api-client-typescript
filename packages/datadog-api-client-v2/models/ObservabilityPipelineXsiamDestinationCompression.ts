/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ObservabilityPipelineXsiamDestinationCompressionAlgorithm } from "./ObservabilityPipelineXsiamDestinationCompressionAlgorithm";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Compression configuration for log events. Supports `gzip` and `zlib`.
 */
export class ObservabilityPipelineXsiamDestinationCompression {
  /**
   * The compression algorithm used for the Xsiam destination.
   */
  "algorithm": ObservabilityPipelineXsiamDestinationCompressionAlgorithm;
  /**
   * Compression level (1-9).
   */
  "level"?: Int64;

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
    algorithm: {
      baseName: "algorithm",
      type: "ObservabilityPipelineXsiamDestinationCompressionAlgorithm",
      required: true,
    },
    level: {
      baseName: "level",
      type: "number",
      format: "int64",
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
    return ObservabilityPipelineXsiamDestinationCompression.attributeTypeMap;
  }

  public constructor() {}
}
