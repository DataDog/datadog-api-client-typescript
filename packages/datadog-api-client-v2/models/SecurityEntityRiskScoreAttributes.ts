/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityEntityConfigRisks } from "./SecurityEntityConfigRisks";
import { SecurityEntityIdentityAttributes } from "./SecurityEntityIdentityAttributes";
import { SecurityEntityMetadata } from "./SecurityEntityMetadata";
import { SecurityEntityRiskScoreAttributesSeverity } from "./SecurityEntityRiskScoreAttributesSeverity";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes of an entity risk score.
 */
export class SecurityEntityRiskScoreAttributes {
  /**
   * Cloud account IDs associated with the entity.
   */
  "accountIds": Array<string>;
  /**
   * Pre-modifier risk score, before any entity-level multipliers are applied.
   */
  "baseRiskScore"?: number;
  /**
   * Number of raw entities collapsed under this resolved identity. Absent on unresolved rows.
   */
  "childEntityCount"?: Int64;
  /**
   * Configuration risks associated with the entity
   */
  "configRisks": SecurityEntityConfigRisks;
  /**
   * Metadata about the entity from cloud providers
   */
  "entityMetadata": SecurityEntityMetadata;
  /**
   * Human-readable name of the entity.
   */
  "entityName"?: string;
  /**
   * Cloud providers associated with the entity.
   */
  "entityProviders": Array<string>;
  /**
   * Roles associated with the entity.
   */
  "entityRoles"?: Array<string>;
  /**
   * Sub-types associated with the entity.
   */
  "entitySubTypes": Array<string>;
  /**
   * Type of the entity (for example, aws_iam_user, aws_ec2_instance).
   */
  "entityType"?: string;
  /**
   * All types associated with the entity.
   */
  "entityTypes"?: Array<string>;
  /**
   * Timestamp when the entity was first detected (Unix milliseconds).
   */
  "firstDetected": Int64;
  /**
   * Identity-provider attributes associated with the entity.
   * Every field is optional and only present when the underlying identity source provides it.
   * Array-valued fields can hold multiple values when several identity sources map to the same entity.
   */
  "identityAttributes"?: SecurityEntityIdentityAttributes;
  /**
   * Title of the most recent signal detected for this entity.
   */
  "lastActivityTitle": string;
  /**
   * Timestamp when the entity was last detected (Unix milliseconds).
   */
  "lastDetected": Int64;
  /**
   * Grouping key for entities resolved against an identity provider.
   * Set to the resolved identity (for example, an email address) for grouped rows,
   * and absent for unresolved entities.
   */
  "resolvedEntityId"?: string;
  /**
   * Human-readable name of the resolved identity, when the row represents a group of entities collapsed under a single identity.
   */
  "resolvedEntityName"?: string;
  /**
   * Identifiers of the cloud resources tied to the entity, collected from its security signals and from its misconfiguration and identity-risk findings. Omitted when the entity has no linked resources.
   */
  "resourceIDs"?: Array<string>;
  /**
   * Current risk score for the entity.
   */
  "riskScore": number;
  /**
   * Change in risk score compared to previous period.
   */
  "riskScoreEvolution": number;
  /**
   * Severity level based on risk score
   */
  "severity": SecurityEntityRiskScoreAttributesSeverity;
  /**
   * Number of risk-contributing security signals detected for this entity.
   */
  "signalsDetected": Int64;
  /**
   * Names of the top contributing entities, ordered by contribution. Populated only in grouped-mode responses.
   */
  "topContributorNames"?: Array<string>;
  /**
   * Risk scores of the top contributing entities, aligned by index with the top contributor names. Populated only in grouped-mode responses.
   */
  "topContributorScores"?: Array<number>;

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
    accountIds: {
      baseName: "accountIds",
      type: "Array<string>",
      required: true,
    },
    baseRiskScore: {
      baseName: "baseRiskScore",
      type: "number",
      format: "double",
    },
    childEntityCount: {
      baseName: "childEntityCount",
      type: "number",
      format: "int64",
    },
    configRisks: {
      baseName: "configRisks",
      type: "SecurityEntityConfigRisks",
      required: true,
    },
    entityMetadata: {
      baseName: "entityMetadata",
      type: "SecurityEntityMetadata",
      required: true,
    },
    entityName: {
      baseName: "entityName",
      type: "string",
    },
    entityProviders: {
      baseName: "entityProviders",
      type: "Array<string>",
      required: true,
    },
    entityRoles: {
      baseName: "entityRoles",
      type: "Array<string>",
    },
    entitySubTypes: {
      baseName: "entitySubTypes",
      type: "Array<string>",
      required: true,
    },
    entityType: {
      baseName: "entityType",
      type: "string",
    },
    entityTypes: {
      baseName: "entityTypes",
      type: "Array<string>",
    },
    firstDetected: {
      baseName: "firstDetected",
      type: "number",
      required: true,
      format: "int64",
    },
    identityAttributes: {
      baseName: "identityAttributes",
      type: "SecurityEntityIdentityAttributes",
    },
    lastActivityTitle: {
      baseName: "lastActivityTitle",
      type: "string",
      required: true,
    },
    lastDetected: {
      baseName: "lastDetected",
      type: "number",
      required: true,
      format: "int64",
    },
    resolvedEntityId: {
      baseName: "resolvedEntityID",
      type: "string",
    },
    resolvedEntityName: {
      baseName: "resolvedEntityName",
      type: "string",
    },
    resourceIDs: {
      baseName: "resourceIDs",
      type: "Array<string>",
    },
    riskScore: {
      baseName: "riskScore",
      type: "number",
      required: true,
      format: "double",
    },
    riskScoreEvolution: {
      baseName: "riskScoreEvolution",
      type: "number",
      required: true,
      format: "double",
    },
    severity: {
      baseName: "severity",
      type: "SecurityEntityRiskScoreAttributesSeverity",
      required: true,
    },
    signalsDetected: {
      baseName: "signalsDetected",
      type: "number",
      required: true,
      format: "int64",
    },
    topContributorNames: {
      baseName: "topContributorNames",
      type: "Array<string>",
    },
    topContributorScores: {
      baseName: "topContributorScores",
      type: "Array<number>",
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
    return SecurityEntityRiskScoreAttributes.attributeTypeMap;
  }

  public constructor() {}
}
