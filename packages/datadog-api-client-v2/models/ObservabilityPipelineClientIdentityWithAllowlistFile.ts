/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ObservabilityPipelineClientIdentityMode } from "./ObservabilityPipelineClientIdentityMode";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Client identity checks against an allowlist file.
 */
export class ObservabilityPipelineClientIdentityWithAllowlistFile {
  /**
   * Path to an allowlist file, relative to the `config` subdirectory of the Worker's data directory. The Worker reloads the file when it changes. Must not contain parent directory (`..`) references.
   */
  "allowlistFile": string;
  /**
   * What happens to a client that no rule allows. `enforce` rejects the TLS handshake. `audit` accepts the client and reports that it would have been rejected.
   */
  "mode"?: ObservabilityPipelineClientIdentityMode;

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
    allowlistFile: {
      baseName: "allowlist_file",
      type: "string",
      required: true,
    },
    mode: {
      baseName: "mode",
      type: "ObservabilityPipelineClientIdentityMode",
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
    return ObservabilityPipelineClientIdentityWithAllowlistFile.attributeTypeMap;
  }

  public constructor() {}
}
