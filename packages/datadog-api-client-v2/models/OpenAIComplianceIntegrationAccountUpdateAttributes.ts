/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { OpenAIComplianceIntegrationAccountAuthenticationUpdate } from "./OpenAIComplianceIntegrationAccountAuthenticationUpdate";
import { OpenAIComplianceIntegrationAccountSettingsUpdate } from "./OpenAIComplianceIntegrationAccountSettingsUpdate";
import { OpenAIComplianceIntegrationDataflowsRequest } from "./OpenAIComplianceIntegrationDataflowsRequest";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Writable attributes used to update an OpenAI Compliance integration account. Every field is optional. Only the provided fields are changed. When `dataflows` is provided, only the dataflow IDs in the request are modified. Dataflows omitted from the map keep their current configuration.
 */
export class OpenAIComplianceIntegrationAccountUpdateAttributes {
  /**
   * Authentication for updating the OpenAI Compliance integration account. Exactly one method is set.
   */
  "authentication"?: OpenAIComplianceIntegrationAccountAuthenticationUpdate;
  /**
   * Data Datadog collects from OpenAI Compliance, keyed by dataflow ID. Each dataflow turns on a distinct type of collection. Set `enabled` to start or stop a dataflow. Every dataflow defaults to `false` when the account is created. On update, omitted fields keep their current values. Every dataflow requires a ChatGPT Enterprise or Edu workspace. If the workspace's Compliance API IP allowlist has entries, it must include the Datadog Webhooks IP ranges. If you enable a dataflow without these, Datadog stores the setting but collects no data. Logs older than 18 hours are not imported.
   */
  "dataflows"?: OpenAIComplianceIntegrationDataflowsRequest;
  /**
   * Human-readable name of the OpenAI Compliance integration account.
   */
  "name"?: string;
  /**
   * Settings for updating the OpenAI Compliance integration account. Only the provided fields are changed.
   */
  "settings"?: OpenAIComplianceIntegrationAccountSettingsUpdate;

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
      type: "OpenAIComplianceIntegrationAccountAuthenticationUpdate",
    },
    dataflows: {
      baseName: "dataflows",
      type: "OpenAIComplianceIntegrationDataflowsRequest",
    },
    name: {
      baseName: "name",
      type: "string",
    },
    settings: {
      baseName: "settings",
      type: "OpenAIComplianceIntegrationAccountSettingsUpdate",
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
    return OpenAIComplianceIntegrationAccountUpdateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
