/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A field of the run definition that differs, as the runs' snapshots name it.
 */
export class GpuBenchmarkSettingDiff {
  /**
   * The field, for example `workload.concurrency` or `endpoint.extra_body`.
   */
  "field": string;
  /**
   * The value of the run compared with.
   */
  "from": string;
  /**
   * The value of the run.
   */
  "to": string;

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
    field: {
      baseName: "field",
      type: "string",
      required: true,
    },
    from: {
      baseName: "from",
      type: "string",
      required: true,
    },
    to: {
      baseName: "to",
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
    return GpuBenchmarkSettingDiff.attributeTypeMap;
  }

  public constructor() {}
}
