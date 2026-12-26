/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { HttpFile } from "../../datadog-api-client-v2/models/HttpFile";

import { HttpFile } from "../../datadog-api-client-common/http/http";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The multipart body of a run import.
 */
export class GpuBenchmarkRunImportRequest {
  /**
   * The run's AIPerf summary file, `profile_export_aiperf.json`, from AIPerf 0.13 or later. Required.
   */
  "file"?: HttpFile;
  /**
   * The UTC offset of the file's `start_time` and `end_time` when they have none, from `-12:00` to
   * `+14:00`. Times with an offset keep it. Defaults to UTC.
   */
  "utcOffset"?: string;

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
    file: {
      baseName: "file",
      type: "HttpFile",
      format: "binary",
    },
    utcOffset: {
      baseName: "utc_offset",
      type: "string",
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
    return GpuBenchmarkRunImportRequest.attributeTypeMap;
  }

  public constructor() {}
}
