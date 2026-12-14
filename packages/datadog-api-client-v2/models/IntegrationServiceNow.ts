/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IntegrationServiceNowAutoCreation } from "./IntegrationServiceNowAutoCreation";
import { IntegrationServiceNowSyncConfig } from "./IntegrationServiceNowSyncConfig";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * ServiceNow integration settings. Use `template_id`; legacy sync fields are deprecated.
 */
export class IntegrationServiceNow {
  /**
   * Deprecated: Assignment group. Use `template_id` and integration templates instead.
   */
  "assignmentGroup"?: string;
  /**
   * Deprecated: Auto-creation settings for ServiceNow incidents from work items. Use automation rules with `ROUTE_TO_INTEGRATION` instead.
   */
  "autoCreation"?: IntegrationServiceNowAutoCreation;
  /**
   * Deprecated: Whether ServiceNow integration is enabled. Use `template_id` and integration templates instead.
   */
  "enabled"?: boolean;
  /**
   * Deprecated: ServiceNow instance name. Use `template_id` and integration templates instead.
   */
  "instanceName"?: string;
  /**
   * Deprecated: Synchronization configuration for ServiceNow integration. Use `template_id` and integration templates instead.
   */
  "syncConfig"?: IntegrationServiceNowSyncConfig;
  /**
   * Identifier of the ServiceNow integration template pinned to this project as its default destination. Set to an empty string on update to clear the pin.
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
    assignmentGroup: {
      baseName: "assignment_group",
      type: "string",
    },
    autoCreation: {
      baseName: "auto_creation",
      type: "IntegrationServiceNowAutoCreation",
    },
    enabled: {
      baseName: "enabled",
      type: "boolean",
    },
    instanceName: {
      baseName: "instance_name",
      type: "string",
    },
    syncConfig: {
      baseName: "sync_config",
      type: "IntegrationServiceNowSyncConfig",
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
    return IntegrationServiceNow.attributeTypeMap;
  }

  public constructor() {}
}
