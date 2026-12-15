import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { EntityRiskContributorCustom } from "./EntityRiskContributorCustom";
import { EntityRiskContributorType } from "./EntityRiskContributorType";
import { SecurityEntityRiskScoreAttributesSeverity } from "./SecurityEntityRiskScoreAttributesSeverity";

/**
 * A single contributor to an entity's risk score.
 */
export class EntityRiskContributor {
  /**
   * Cloud SIEM-specific scoring fields for a single contributor.
   */
  "custom": EntityRiskContributorCustom;
  /**
   * Identifier of the finding behind this contributor. Only set for misconfiguration and identity-risk contributors.
   */
  "findingId"?: string;
  /**
   * Timestamp when the contributor was last seen (Unix milliseconds). For misconfiguration and identity-risk contributors, this value is the timestamp when the finding was first seen.
   */
  "lastSeenAt": number;
  /**
   * Identifier of the detection rule. Only set for detection-rule contributors.
   */
  "ruleId"?: string;
  /**
   * Name of the rule or policy behind this contributor.
   */
  "ruleName"?: string;
  /**
   * Severity level based on risk score
   */
  "severity": SecurityEntityRiskScoreAttributesSeverity;
  /**
   * Identifiers of the security signals behind this contributor. Only set for detection-rule contributors.
   */
  "signalIds"?: Array<string>;
  /**
   * The contributor type.
   */
  "type": EntityRiskContributorType;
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
    custom: {
      baseName: "custom",
      type: "EntityRiskContributorCustom",
      required: true,
    },
    findingId: {
      baseName: "finding_id",
      type: "string",
    },
    lastSeenAt: {
      baseName: "last_seen_at",
      type: "number",
      required: true,
      format: "int64",
    },
    ruleId: {
      baseName: "rule_id",
      type: "string",
    },
    ruleName: {
      baseName: "rule_name",
      type: "string",
    },
    severity: {
      baseName: "severity",
      type: "SecurityEntityRiskScoreAttributesSeverity",
      required: true,
    },
    signalIds: {
      baseName: "signal_ids",
      type: "Array<string>",
    },
    type: {
      baseName: "type",
      type: "EntityRiskContributorType",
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
    return EntityRiskContributor.attributeTypeMap;
  }

  public constructor() {}
}
