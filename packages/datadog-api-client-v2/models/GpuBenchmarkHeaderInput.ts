/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A custom header to send with every request, for example an API token. On create, every header needs a value. On update, a header without a value keeps the value stored for that name. Not supported when the location type is `cluster`.
 */
export class GpuBenchmarkHeaderInput {
  /**
   * The header name: an HTTP token, unique case-insensitively. Headers set by the load generator, and names starting with `proxy-`, are rejected.
   */
  "name": string;
  /**
   * The header value. Write-only: it is stored encrypted and never returned.
   */
  "value"?: string;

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
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    value: {
      baseName: "value",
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
    return GpuBenchmarkHeaderInput.attributeTypeMap;
  }

  public constructor() {}
}
