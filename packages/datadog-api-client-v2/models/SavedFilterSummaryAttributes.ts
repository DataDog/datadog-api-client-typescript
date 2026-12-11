/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SavedFilterCreationType } from "./SavedFilterCreationType";
import { SavedFilterTargetingRule } from "./SavedFilterTargetingRule";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Saved filter details in a list response, including how many feature flags reference the filter. Targeting rules are included only when the request sets `include_rules` to true.
 */
export class SavedFilterSummaryAttributes {
  /**
   * The number of feature flags that are not archived and reference this saved filter in any environment, whether the flag is enabled there or not. Counts flags, not flag environments.
   */
  "activeFlagCount": number;
  /**
   * The time the saved filter was archived. Omitted when the filter is not archived.
   */
  "archivedAt"?: Date;
  /**
   * The time the saved filter was created.
   */
  "createdAt": Date;
  /**
   * The ID of the user who created the saved filter.
   */
  "createdBy": string;
  /**
   * How the saved filter was authored. RULES indicates rule-based authoring and LIST indicates list import. Both types return targeting rules and conditions.
   */
  "creationType": SavedFilterCreationType;
  /**
   * A description of the saved filter. Omitted when no description is set.
   */
  "description"?: string;
  /**
   * Optional JSON metadata supplied by migration tools for tracking the source of a saved filter. The serialized value must not exceed 4096 bytes.
   */
  "migrationMetadata"?: { [key: string]: any };
  /**
   * The name of the saved filter.
   */
  "name": string;
  /**
   * The number of active flags that reference this saved filter in at least one enabled environment marked as production.
   */
  "productionFlagCount": number;
  /**
   * Targeting rules combined with OR. Included only when the request sets `include_rules` to true.
   */
  "targetingRules"?: Array<SavedFilterTargetingRule>;
  /**
   * The time the saved filter was last updated.
   */
  "updatedAt": Date;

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
    activeFlagCount: {
      baseName: "active_flag_count",
      type: "number",
      required: true,
      format: "int32",
    },
    archivedAt: {
      baseName: "archived_at",
      type: "Date",
      format: "date-time",
    },
    createdAt: {
      baseName: "created_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    createdBy: {
      baseName: "created_by",
      type: "string",
      required: true,
    },
    creationType: {
      baseName: "creation_type",
      type: "SavedFilterCreationType",
      required: true,
    },
    description: {
      baseName: "description",
      type: "string",
    },
    migrationMetadata: {
      baseName: "migration_metadata",
      type: "{ [key: string]: any; }",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    productionFlagCount: {
      baseName: "production_flag_count",
      type: "number",
      required: true,
      format: "int32",
    },
    targetingRules: {
      baseName: "targeting_rules",
      type: "Array<SavedFilterTargetingRule>",
    },
    updatedAt: {
      baseName: "updated_at",
      type: "Date",
      required: true,
      format: "date-time",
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
    return SavedFilterSummaryAttributes.attributeTypeMap;
  }

  public constructor() {}
}
