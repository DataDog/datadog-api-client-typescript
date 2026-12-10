/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkData } from "./GpuBenchmarkData";
import { GpuBenchmarkListMeta } from "./GpuBenchmarkListMeta";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A page of GPU benchmarks.
 */
export class GpuBenchmarksResponse {
  /**
   * GPU benchmarks.
   */
  "data": Array<GpuBenchmarkData>;
  /**
   * Metadata of a list.
   */
  "meta"?: GpuBenchmarkListMeta;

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
    data: {
      baseName: "data",
      type: "Array<GpuBenchmarkData>",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "GpuBenchmarkListMeta",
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
    return GpuBenchmarksResponse.attributeTypeMap;
  }

  public constructor() {}
}
