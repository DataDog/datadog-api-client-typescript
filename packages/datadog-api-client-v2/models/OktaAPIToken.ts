/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { OktaAPITokenApiToken } from "./OktaAPITokenApiToken";
import { OktaAPITokenDomain } from "./OktaAPITokenDomain";
import { OktaAPITokenType } from "./OktaAPITokenType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The definition of the `OktaAPIToken` object.
 */
export class OktaAPIToken {
  /**
   * Your [Okta API token](https://developer.okta.com/docs/guides/create-an-api-token/main/). Note: don't provide the `SSWS ` prefix.
   */
  "apiToken": OktaAPITokenApiToken;
  /**
   * [Locate the domain](https://developer.okta.com/docs/guides/find-your-domain/main/) associated with your Okta organization (e.g., `example.okta.com`)
   */
  "domain": OktaAPITokenDomain;
  /**
   * The definition of the `OktaAPIToken` object.
   */
  "type": OktaAPITokenType;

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
    apiToken: {
      baseName: "api_token",
      type: "OktaAPITokenApiToken",
      required: true,
    },
    domain: {
      baseName: "domain",
      type: "OktaAPITokenDomain",
      required: true,
    },
    type: {
      baseName: "type",
      type: "OktaAPITokenType",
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
    return OktaAPIToken.attributeTypeMap;
  }

  public constructor() {}
}
