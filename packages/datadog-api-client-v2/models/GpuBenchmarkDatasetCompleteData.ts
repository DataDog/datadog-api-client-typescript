/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkDatasetCompleteAttributes } from "./GpuBenchmarkDatasetCompleteAttributes";
import { GpuBenchmarkDatasetType } from "./GpuBenchmarkDatasetType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data to complete a benchmark dataset upload.
 */
export class GpuBenchmarkDatasetCompleteData {
  /**
   * Attributes to complete a benchmark dataset upload with.
   */
  "attributes": GpuBenchmarkDatasetCompleteAttributes;
  /**
   * The ID of the dataset, which must match the one in the path.
   */
  "id": string;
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
      type: "GpuBenchmarkDatasetCompleteAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
      format: "uuid",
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
    return GpuBenchmarkDatasetCompleteData.attributeTypeMap;
  }

  public constructor() {}
}
