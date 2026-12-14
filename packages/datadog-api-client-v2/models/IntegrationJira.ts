/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IntegrationJiraAutoCreation } from "./IntegrationJiraAutoCreation";
import { IntegrationJiraInboundCreation } from "./IntegrationJiraInboundCreation";
import { IntegrationJiraMetadata } from "./IntegrationJiraMetadata";
import { IntegrationJiraSync } from "./IntegrationJiraSync";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Jira integration settings. Use `template_id` and `inbound_creation`; legacy sync fields are deprecated.
 */
export class IntegrationJira {
  /**
   * Deprecated: Auto-creation settings for Jira issues from work items. Use automation rules with `ROUTE_TO_INTEGRATION` instead.
   */
  "autoCreation"?: IntegrationJiraAutoCreation;
  /**
   * Deprecated: Whether Jira integration is enabled. Use `template_id` and integration templates instead.
   */
  "enabled"?: boolean;
  /**
   * Configuration for creating Datadog work items from incoming Jira issues using the project's pinned Jira integration template.
   */
  "inboundCreation"?: IntegrationJiraInboundCreation;
  /**
   * Deprecated: Metadata for connecting a Work Management project to a Jira project. Use `template_id` and integration templates instead.
   */
  "metadata"?: IntegrationJiraMetadata;
  /**
   * Deprecated: Synchronization configuration for Jira integration. Use `template_id` and integration templates instead.
   */
  "sync"?: IntegrationJiraSync;
  /**
   * Identifier of the Jira integration template pinned to this project as its default destination. Set to an empty string on update to clear the pin.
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
    autoCreation: {
      baseName: "auto_creation",
      type: "IntegrationJiraAutoCreation",
    },
    enabled: {
      baseName: "enabled",
      type: "boolean",
    },
    inboundCreation: {
      baseName: "inbound_creation",
      type: "IntegrationJiraInboundCreation",
    },
    metadata: {
      baseName: "metadata",
      type: "IntegrationJiraMetadata",
    },
    sync: {
      baseName: "sync",
      type: "IntegrationJiraSync",
    },
    templateId: {
      baseName: "template_id",
      type: "string",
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
    return IntegrationJira.attributeTypeMap;
  }

  public constructor() {}
}
