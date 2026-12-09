/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CreateSavedFilterCreationType } from "./CreateSavedFilterCreationType";
import { SavedFilterTargetingRuleRequest } from "./SavedFilterTargetingRuleRequest";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes for creating a saved filter.
 */
export class CreateSavedFilterAttributes {
  /**
   * How the saved filter was authored. RULES indicates rule-based authoring and LIST indicates list import. Omitted, null, and empty values default to RULES.
   */
  "creationType"?: CreateSavedFilterCreationType;
  /**
   * A description to store with the saved filter. Omit or send null to leave the description unset. An empty string is stored as an empty description.
   */
  "description"?: string;
  /**
   * Optional JSON metadata for client-side migration tracking. The decoded JSON representation must not exceed 4096 bytes. This metadata does not make create requests idempotent.
   */
  "migrationMetadata"?: any;
  /**
   * The name of the saved filter. Must be nonempty and unique among non-deleted saved filters in the organization. Archived saved filters still reserve their names.
   */
  "name": string;
  /**
   * Targeting rules combined with OR. Conditions within each rule are combined with AND. Both LIST and RULES use this structure. Saved filters cannot reference other saved filters.
   */
  "targetingRules": Array<SavedFilterTargetingRuleRequest>;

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
    creationType: {
      baseName: "creation_type",
      type: "CreateSavedFilterCreationType",
    },
    description: {
      baseName: "description",
      type: "string",
    },
    migrationMetadata: {
      baseName: "migration_metadata",
      type: "any",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    targetingRules: {
      baseName: "targeting_rules",
      type: "Array<SavedFilterTargetingRuleRequest>",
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
    return CreateSavedFilterAttributes.attributeTypeMap;
  }

  public constructor() {}
}
