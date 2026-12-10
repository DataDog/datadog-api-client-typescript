/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkDatasetAttributes } from "./GpuBenchmarkDatasetAttributes";
import { GpuBenchmarkDatasetType } from "./GpuBenchmarkDatasetType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A benchmark dataset, to replay the organization's own traffic: uploaded to Datadog, or left in a customer cluster, on a volume its runs mount.
 */
export class GpuBenchmarkDataset {
  /**
   * Attributes of a benchmark dataset. Its content is never returned.
   */
  "attributes": GpuBenchmarkDatasetAttributes;
  /**
   * The ID of the dataset.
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
      type: "GpuBenchmarkDatasetAttributes",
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
    return GpuBenchmarkDataset.attributeTypeMap;
  }

  public constructor() {}
}
