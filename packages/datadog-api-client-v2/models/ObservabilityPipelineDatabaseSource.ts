/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ObservabilityPipelineDatabaseSourceEngine } from "./ObservabilityPipelineDatabaseSourceEngine";
import { ObservabilityPipelineDatabaseSourceQuery } from "./ObservabilityPipelineDatabaseSourceQuery";
import { ObservabilityPipelineDatabaseSourceType } from "./ObservabilityPipelineDatabaseSourceType";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The `database` source runs SQL queries against a MySQL or Microsoft SQL Server database on a schedule and emits each result row as a log event.
 * Queries run in parallel over a connection pool shared by the whole source.
 *
 * **Supported pipeline types:** logs
 */
export class ObservabilityPipelineDatabaseSource {
  /**
   * The database to connect to.
   */
  "engine": ObservabilityPipelineDatabaseSourceEngine;
  /**
   * The unique identifier for this component. Used in other parts of the pipeline to reference this component (for example, as the `input` to downstream components).
   */
  "id": string;
  /**
   * Size of the connection pool shared by all queries. Defaults to the number of queries, up to 50. Requires Worker version 2.27 or later.
   */
  "maxConnections"?: Int64;
  /**
   * The queries to run. Query names must be unique within the source. More than one query requires Worker version 2.27 or later.
   */
  "queries": Array<ObservabilityPipelineDatabaseSourceQuery>;
  /**
   * The source type. Always `database`.
   */
  "type": ObservabilityPipelineDatabaseSourceType;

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
    engine: {
      baseName: "engine",
      type: "ObservabilityPipelineDatabaseSourceEngine",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    maxConnections: {
      baseName: "max_connections",
      type: "number",
      format: "int64",
    },
    queries: {
      baseName: "queries",
      type: "Array<ObservabilityPipelineDatabaseSourceQuery>",
      required: true,
    },
    type: {
      baseName: "type",
      type: "ObservabilityPipelineDatabaseSourceType",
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
    return ObservabilityPipelineDatabaseSource.attributeTypeMap;
  }

  public constructor() {}
}
