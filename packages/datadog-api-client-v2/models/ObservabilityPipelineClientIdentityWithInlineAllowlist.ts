/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ObservabilityPipelineClientIdentityAllowlist } from "./ObservabilityPipelineClientIdentityAllowlist";
import { ObservabilityPipelineClientIdentityMode } from "./ObservabilityPipelineClientIdentityMode";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Client identity checks against an allowlist defined in the pipeline.
 */
export class ObservabilityPipelineClientIdentityWithInlineAllowlist {
  /**
   * An allowlist of client identities. A client is allowed when any rule matches.
   */
  "allowlist": ObservabilityPipelineClientIdentityAllowlist;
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
    allowlist: {
      baseName: "allowlist",
      type: "ObservabilityPipelineClientIdentityAllowlist",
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
    return ObservabilityPipelineClientIdentityWithInlineAllowlist.attributeTypeMap;
  }

  public constructor() {}
}
