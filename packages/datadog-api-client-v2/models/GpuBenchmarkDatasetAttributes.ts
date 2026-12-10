/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkDatasetFormat } from "./GpuBenchmarkDatasetFormat";
import { GpuBenchmarkDatasetStatus } from "./GpuBenchmarkDatasetStatus";
import { GpuBenchmarkDatasetVolume } from "./GpuBenchmarkDatasetVolume";
import { GpuBenchmarkLocation } from "./GpuBenchmarkLocation";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes of a benchmark dataset. Its content is never returned.
 */
export class GpuBenchmarkDatasetAttributes {
  /**
   * When the upload of the dataset completed. Set once the dataset is ready.
   */
  "completedAt"?: Date;
  /**
   * When the dataset was created.
   */
  "createdAt": Date;
  /**
   * The UUID of the user who created the dataset.
   */
  "createdBy": string;
  /**
   * The format of the records of a benchmark dataset.
   */
  "format": GpuBenchmarkDatasetFormat;
  /**
   * Whether the records of the dataset have timestamps, which `timestamps` replay needs. Computed from the records of an uploaded dataset; declared for a dataset in a cluster, and always true for Weka traces.
   */
  "hasTimestamps": boolean;
  /**
   * Where runs execute. Part of the run definition.
   */
  "location"?: GpuBenchmarkLocation;
  /**
   * The name of the dataset.
   */
  "name": string;
  /**
   * The number of parts of the dataset. Set once an uploaded dataset is ready. Not set for a dataset in a cluster.
   */
  "partCount"?: Int64;
  /**
   * The number of records of the dataset. Set once an uploaded dataset is ready. 0 for a dataset in a cluster, which Datadog never reads.
   */
  "recordCount": Int64;
  /**
   * The size of the dataset in bytes. Set once an uploaded dataset is ready. 0 for a dataset in a cluster, which Datadog never reads.
   */
  "sizeBytes": Int64;
  /**
   * The status of a benchmark dataset, `uploading` until its upload completes, then `ready`. A dataset in a cluster has nothing to upload, and is `ready` once created.
   */
  "status": GpuBenchmarkDatasetStatus;
  /**
   * When the dataset was last updated.
   */
  "updatedAt": Date;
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
    completedAt: {
      baseName: "completed_at",
      type: "Date",
      format: "date-time",
    },
    createdAt: {
      baseName: "created_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    createdBy: {
      baseName: "created_by",
      type: "string",
      required: true,
    },
    format: {
      baseName: "format",
      type: "GpuBenchmarkDatasetFormat",
      required: true,
    },
    hasTimestamps: {
      baseName: "has_timestamps",
      type: "boolean",
      required: true,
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
    partCount: {
      baseName: "part_count",
      type: "number",
      format: "int64",
    },
    recordCount: {
      baseName: "record_count",
      type: "number",
      required: true,
      format: "int64",
    },
    sizeBytes: {
      baseName: "size_bytes",
      type: "number",
      required: true,
      format: "int64",
    },
    status: {
      baseName: "status",
      type: "GpuBenchmarkDatasetStatus",
      required: true,
    },
    updatedAt: {
      baseName: "updated_at",
      type: "Date",
      required: true,
      format: "date-time",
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
    return GpuBenchmarkDatasetAttributes.attributeTypeMap;
  }

  public constructor() {}
}
