/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Starts a run of the benchmark on a cron, evaluated in UTC, at most once an hour. Runs
 * start within a few minutes of each firing, as the user who last set the schedule, and a
 * firing is skipped while the benchmark already has an active run or sweep. Not part of
 * the run definition.
 */
export class GpuBenchmarkSchedule {
  /**
   * A 5-field cron expression (minute, hour, day of month, month, day of week).
   */
  "cron": string;
  /**
   * Keeps the cron without starting runs.
   */
  "paused": boolean;
  /**
   * UUID of the user who last set the schedule. Scheduled runs are created as theirs.
   */
  "setBy"?: string;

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
    cron: {
      baseName: "cron",
      type: "string",
      required: true,
    },
    paused: {
      baseName: "paused",
      type: "boolean",
      required: true,
    },
    setBy: {
      baseName: "set_by",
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
    return GpuBenchmarkSchedule.attributeTypeMap;
  }

  public constructor() {}
}
