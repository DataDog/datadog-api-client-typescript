/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ObservabilityPipelineDatabaseSourceQueryExecutionMode } from "./ObservabilityPipelineDatabaseSourceQueryExecutionMode";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * How the query runs and where it resumes between executions.
 */
export class ObservabilityPipelineDatabaseSourceQueryExecution {
  /**
   * Column used to track new rows, such as an auto-incrementing ID or a timestamp. Required when `mode` is `incremental`.
   * Sort rows by this column in the direction of the comparison: `>` or `>=` with `ORDER BY <column>`, `<` or `<=` with `ORDER BY <column> DESC`.
   */
  "column"?: string;
  /**
   * The execution mode.
   * - `batch`: Runs the same query on each execution and returns all results. Ignores end-to-end acknowledgments.
   * - `incremental`: Runs a parameterized query that returns only rows past a stored checkpoint. The query must include a placeholder for the checkpoint value (`?` for MySQL, `@P1` for Microsoft SQL Server) and an `ORDER BY` clause on `column`.
   */
  "mode": ObservabilityPipelineDatabaseSourceQueryExecutionMode;
  /**
   * Checkpoint value to start querying from when no checkpoint is stored. Required when `mode` is `incremental`. Changing `start_value` or `column` discards the stored checkpoint.
   */
  "startValue"?: string;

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
    column: {
      baseName: "column",
      type: "string",
    },
    mode: {
      baseName: "mode",
      type: "ObservabilityPipelineDatabaseSourceQueryExecutionMode",
      required: true,
    },
    startValue: {
      baseName: "start_value",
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
    return ObservabilityPipelineDatabaseSourceQueryExecution.attributeTypeMap;
  }

  public constructor() {}
}
