/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Latency targets. A request within all of them counts as a good request. Zero or omitted means no target.
 */
export class GpuBenchmarkTargets {
  /**
   * Target inter-token latency (time per output token), in milliseconds.
   */
  "itlMs"?: number;
  /**
   * Target time to first token, in milliseconds.
   */
  "ttftMs"?: number;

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
    itlMs: {
      baseName: "itl_ms",
      type: "number",
      format: "double",
    },
    ttftMs: {
      baseName: "ttft_ms",
      type: "number",
      format: "double",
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
    return GpuBenchmarkTargets.attributeTypeMap;
  }

  public constructor() {}
}
