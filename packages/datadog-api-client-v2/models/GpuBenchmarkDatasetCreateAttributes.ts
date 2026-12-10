/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkDatasetFormat } from "./GpuBenchmarkDatasetFormat";
import { GpuBenchmarkDatasetVolume } from "./GpuBenchmarkDatasetVolume";
import { GpuBenchmarkLocation } from "./GpuBenchmarkLocation";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes to create a benchmark dataset with.
 */
export class GpuBenchmarkDatasetCreateAttributes {
  /**
   * The format of the records of a benchmark dataset.
   */
  "format": GpuBenchmarkDatasetFormat;
  /**
   * For a `mooncake_trace` dataset in a cluster, declares that every record has a timestamp, for `timestamps` replay. Weka traces always have them. Not allowed for an uploaded dataset, whose value is computed from its records.
   */
  "hasTimestamps"?: boolean;
  /**
   * Where runs execute. Part of the run definition.
   */
  "location"?: GpuBenchmarkLocation;
  /**
   * The name of the dataset, from 1 to 200 characters.
   */
  "name": string;
  /**
   * Where a dataset is in its cluster: a file (Mooncake traces) or a directory of
   * per-trace JSON files (Weka traces) on a PersistentVolumeClaim of the cluster's
   * benchmark namespace, `datadog-gpu-benchmark`. Runs mount it read-only; Datadog never
   * reads it, so its records are only checked when a run loads them. Required for a
   * dataset in a cluster, and not allowed otherwise.
   */
  "volume"?: GpuBenchmarkDatasetVolume;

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
    format: {
      baseName: "format",
      type: "GpuBenchmarkDatasetFormat",
      required: true,
    },
    hasTimestamps: {
      baseName: "has_timestamps",
      type: "boolean",
    },
    location: {
      baseName: "location",
      type: "GpuBenchmarkLocation",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    volume: {
      baseName: "volume",
      type: "GpuBenchmarkDatasetVolume",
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
    return GpuBenchmarkDatasetCreateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
