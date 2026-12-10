/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Where a dataset is in its cluster: a file (Mooncake traces) or a directory of
 * per-trace JSON files (Weka traces) on a PersistentVolumeClaim of the cluster's
 * benchmark namespace, `datadog-gpu-benchmark`. Runs mount it read-only; Datadog never
 * reads it, so its records are only checked when a run loads them. Required for a
 * dataset in a cluster, and not allowed otherwise.
 */
export class GpuBenchmarkDatasetVolume {
  /**
   * The name of the PersistentVolumeClaim, a DNS-1123 subdomain. The `datadog-gpu-benchmark` Helm chart creates `datadog-gpu-benchmark-datasets` with `datasetVolume.enabled`.
   */
  "claimName": string;
  /**
   * The path of the dataset, relative to the volume's root, already clean and without `..` segments.
   */
  "path": string;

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
    claimName: {
      baseName: "claim_name",
      type: "string",
      required: true,
    },
    path: {
      baseName: "path",
      type: "string",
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
    return GpuBenchmarkDatasetVolume.attributeTypeMap;
  }

  public constructor() {}
}
