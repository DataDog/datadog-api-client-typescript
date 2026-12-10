/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkDatasetCreateAttributes } from "./GpuBenchmarkDatasetCreateAttributes";
import { GpuBenchmarkDatasetType } from "./GpuBenchmarkDatasetType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data to create a benchmark dataset.
 */
export class GpuBenchmarkDatasetCreateData {
  /**
   * Attributes to create a benchmark dataset with.
   */
  "attributes": GpuBenchmarkDatasetCreateAttributes;
  /**
   * The JSON:API type of a benchmark dataset.
   */
  "type": GpuBenchmarkDatasetType;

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
    attributes: {
      baseName: "attributes",
      type: "GpuBenchmarkDatasetCreateAttributes",
      required: true,
    },
    type: {
      baseName: "type",
      type: "GpuBenchmarkDatasetType",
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
    return GpuBenchmarkDatasetCreateData.attributeTypeMap;
  }

  public constructor() {}
}
