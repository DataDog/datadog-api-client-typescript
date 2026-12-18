/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { OpenAIComplianceIntegrationAccountAuthenticationResponse } from "./OpenAIComplianceIntegrationAccountAuthenticationResponse";
import { OpenAIComplianceIntegrationAccountSettingsResponse } from "./OpenAIComplianceIntegrationAccountSettingsResponse";
import { OpenAIComplianceIntegrationDataflowsResponse } from "./OpenAIComplianceIntegrationDataflowsResponse";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of an OpenAI Compliance integration account returned in responses.
 */
export class OpenAIComplianceIntegrationAccountResponseAttributes {
  /**
   * Authentication configured on the OpenAI Compliance integration account.
   */
  "authentication"?: OpenAIComplianceIntegrationAccountAuthenticationResponse;
  /**
   * Data Datadog collects from OpenAI Compliance, keyed by dataflow ID.
   */
  "dataflows"?: OpenAIComplianceIntegrationDataflowsResponse;
  /**
   * Human-readable name of the OpenAI Compliance integration account.
   */
  "name": string;
  /**
   * Settings configured on the OpenAI Compliance integration account.
   */
  "settings": OpenAIComplianceIntegrationAccountSettingsResponse;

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
    authentication: {
      baseName: "authentication",
      type: "OpenAIComplianceIntegrationAccountAuthenticationResponse",
    },
    dataflows: {
      baseName: "dataflows",
      type: "OpenAIComplianceIntegrationDataflowsResponse",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    settings: {
      baseName: "settings",
      type: "OpenAIComplianceIntegrationAccountSettingsResponse",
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
    return OpenAIComplianceIntegrationAccountResponseAttributes.attributeTypeMap;
  }

  public constructor() {}
}
