/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ProjectColumnsConfig } from "./ProjectColumnsConfig";
import { ProjectSettings } from "./ProjectSettings";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Project attributes.
 */
export class ProjectAttributes {
  /**
   * Project columns configuration.
   */
  "columnsConfig"?: ProjectColumnsConfig;
  /**
   * The project's default work item type ID. Pass it as `type_id` when creating a work item in this project. Defaults to the Standard work item type ID (`00000000-0000-0000-0000-000000000001`) when no custom default is set.
   */
  "defaultWorkTypeId"?: string;
  /**
   * List of enabled custom work item type IDs.
   */
  "enabledCustomCaseTypes"?: Array<string>;
  /**
   * The project's key.
   */
  "key"?: string;
  /**
   * Project's name.
   */
  "name"?: string;
  /**
   * Whether the project is restricted.
   */
  "restricted"?: boolean;
  /**
   * Project settings.
   */
  "settings"?: ProjectSettings;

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
    columnsConfig: {
      baseName: "columns_config",
      type: "ProjectColumnsConfig",
    },
    defaultWorkTypeId: {
      baseName: "default_work_type_id",
      type: "string",
    },
    enabledCustomCaseTypes: {
      baseName: "enabled_custom_case_types",
      type: "Array<string>",
    },
    key: {
      baseName: "key",
      type: "string",
    },
    name: {
      baseName: "name",
      type: "string",
    },
    restricted: {
      baseName: "restricted",
      type: "boolean",
    },
    settings: {
      baseName: "settings",
      type: "ProjectSettings",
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
    return ProjectAttributes.attributeTypeMap;
  }

  public constructor() {}
}
