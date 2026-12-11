/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SavedFilterCreationType } from "./SavedFilterCreationType";
import { SavedFilterTargetingRuleRequest } from "./SavedFilterTargetingRuleRequest";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The fields of the saved filter to create.
 */
export class CreateSavedFilterAttributes {
  /**
   * How the saved filter was authored. RULES indicates rule-based authoring and LIST indicates list import. Both types return targeting rules and conditions.
   */
  "creationType"?: SavedFilterCreationType;
  /**
   * An optional description of the saved filter.
   */
  "description"?: string;
  /**
   * Optional JSON metadata recording where a saved filter came from. Returned by both the create and list operations, which lets a migration tool match stored filters against its source system and skip the ones it has already imported. The serialized value must not exceed 4096 bytes.
   */
  "migrationMetadata"?: { [key: string]: any };
  /**
   * The name of the saved filter. Must be unique within the organization. A name that is already in use returns a 409 response.
   */
  "name": string;
  /**
   * Targeting rules combined with OR. Conditions within each rule are combined with AND. Must contain at least one rule. Saved filters cannot reference other saved filters, so a condition that carries a saved filter reference returns a 400 response. Feature flag allocations and experiment protocol targeting rules can both reference a saved filter.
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
      type: "SavedFilterCreationType",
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
