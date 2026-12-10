/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkDataset } from "./GpuBenchmarkDataset";
import { GpuBenchmarkDatasetsResponseMeta } from "./GpuBenchmarkDatasetsResponseMeta";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Response with a list of benchmark datasets.
 */
export class GpuBenchmarkDatasetsResponse {
  /**
   * A list of benchmark datasets.
   */
  "data": Array<GpuBenchmarkDataset>;
  /**
   * Metadata of a list of benchmark datasets.
   */
  "meta": GpuBenchmarkDatasetsResponseMeta;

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
      type: "Array<GpuBenchmarkDataset>",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "GpuBenchmarkDatasetsResponseMeta",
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
    return GpuBenchmarkDatasetsResponse.attributeTypeMap;
  }

  public constructor() {}
}
