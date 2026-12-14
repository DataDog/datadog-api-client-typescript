/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { AutomationRuleActionIntegrationType } from "./AutomationRuleActionIntegrationType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Configuration for the action to execute, dependent on the action type.
 */
export class AutomationRuleActionData {
  /**
   * The type of AI agent to assign. Required when the action type is `ASSIGN_AGENT`.
   */
  "agentType"?: string;
  /**
   * The identifier of the AI agent to assign to the work item. Required when the action type is `ASSIGN_AGENT`.
   */
  "assignedAgentId"?: string;
  /**
   * The handle of the Datadog workflow to execute. Required when the action type is `EXECUTE_WORKFLOW`.
   */
  "handle"?: string;
  /**
   * Target third-party integration type for a `ROUTE_TO_INTEGRATION` action. Derived server-side from the referenced integration template.
   */
  "integrationType"?: AutomationRuleActionIntegrationType;
  /**
   * Identifier of the integration template to route matching work items to. Required when the action type is `ROUTE_TO_INTEGRATION`.
   */
  "templateId"?: string;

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
    agentType: {
      baseName: "agent_type",
      type: "string",
    },
    assignedAgentId: {
      baseName: "assigned_agent_id",
      type: "string",
    },
    handle: {
      baseName: "handle",
      type: "string",
    },
    integrationType: {
      baseName: "integration_type",
      type: "AutomationRuleActionIntegrationType",
    },
    templateId: {
      baseName: "template_id",
      type: "string",
      format: "uuid",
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
    return AutomationRuleActionData.attributeTypeMap;
  }

  public constructor() {}
}
