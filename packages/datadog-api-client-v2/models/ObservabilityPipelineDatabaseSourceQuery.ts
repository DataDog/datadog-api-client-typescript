/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ObservabilityPipelineDatabaseSourceQueryExecution } from "./ObservabilityPipelineDatabaseSourceQueryExecution";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A SQL query that the source runs on a schedule.
 */
export class ObservabilityPipelineDatabaseSourceQuery {
  /**
   * How the query runs and where it resumes between executions.
   */
  "execution": ObservabilityPipelineDatabaseSourceQueryExecution;
  /**
   * Relative path to the `.sql` file that holds the query, resolved under the Worker's configuration directory.
   */
  "filePath": string;
  /**
   * The name of the query. Only alphanumeric characters, underscores, and hyphens are allowed.
   */
  "name": string;
  /**
   * A 5-field cron expression (minute hour day month weekday), in UTC, for when to run the query.
   */
  "schedule": string;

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
    execution: {
      baseName: "execution",
      type: "ObservabilityPipelineDatabaseSourceQueryExecution",
      required: true,
    },
    filePath: {
      baseName: "file_path",
      type: "string",
      required: true,
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    schedule: {
      baseName: "schedule",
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
    return ObservabilityPipelineDatabaseSourceQuery.attributeTypeMap;
  }

  public constructor() {}
}
