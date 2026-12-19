/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ObservabilityPipelineDatabaseSourceEngineAuth } from "./ObservabilityPipelineDatabaseSourceEngineAuth";
import { ObservabilityPipelineDatabaseSourceEngineType } from "./ObservabilityPipelineDatabaseSourceEngineType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The database to connect to.
 */
export class ObservabilityPipelineDatabaseSourceEngine {
  /**
   * How the source authenticates to Microsoft SQL Server. Required when `type` is `mssql`, and not allowed for other engines.
   */
  "auth"?: ObservabilityPipelineDatabaseSourceEngineAuth;
  /**
   * Name of the environment variable or secret that holds the database connection string. For `mssql`, use an ADO.NET connection string. Defaults to `SOURCE_DATABASE_CONNECTION_STRING`.
   */
  "connectionStringKey"?: string;
  /**
   * The database engine. `mssql` covers Microsoft SQL Server, Azure SQL Database, and Azure SQL Managed Instance, and requires Worker version 2.27 or later.
   */
  "type": ObservabilityPipelineDatabaseSourceEngineType;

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
    auth: {
      baseName: "auth",
      type: "ObservabilityPipelineDatabaseSourceEngineAuth",
    },
    connectionStringKey: {
      baseName: "connection_string_key",
      type: "string",
    },
    type: {
      baseName: "type",
      type: "ObservabilityPipelineDatabaseSourceEngineType",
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
    return ObservabilityPipelineDatabaseSourceEngine.attributeTypeMap;
  }

  public constructor() {}
}
