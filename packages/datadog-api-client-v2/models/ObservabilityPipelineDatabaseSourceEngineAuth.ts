/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ObservabilityPipelineDatabaseSourceEngineAuthCredential } from "./ObservabilityPipelineDatabaseSourceEngineAuthCredential";
import { ObservabilityPipelineDatabaseSourceEngineAuthStrategy } from "./ObservabilityPipelineDatabaseSourceEngineAuthStrategy";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * How the source authenticates to Microsoft SQL Server. Required when `type` is `mssql`, and not allowed for other engines.
 */
export class ObservabilityPipelineDatabaseSourceEngineAuth {
  /**
   * Azure credential used to get Microsoft Entra ID tokens. Required when `strategy` is `entra_id`, and not allowed when `strategy` is `sql`. The `azure_credential_kind` field selects the credential type.
   */
  "credential"?: ObservabilityPipelineDatabaseSourceEngineAuthCredential;
  /**
   * The authentication strategy.
   * - `sql`: SQL Server authentication, with `User ID` and `Password` in the connection string.
   * - `entra_id`: Microsoft Entra ID authentication with `credential`. The connection string must not contain `User ID` or `Password`.
   */
  "strategy": ObservabilityPipelineDatabaseSourceEngineAuthStrategy;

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
    credential: {
      baseName: "credential",
      type: "ObservabilityPipelineDatabaseSourceEngineAuthCredential",
    },
    strategy: {
      baseName: "strategy",
      type: "ObservabilityPipelineDatabaseSourceEngineAuthStrategy",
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
    return ObservabilityPipelineDatabaseSourceEngineAuth.attributeTypeMap;
  }

  public constructor() {}
}
