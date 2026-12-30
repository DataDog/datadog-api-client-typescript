/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CampaignRelationshipPolicyScope } from "./CampaignRelationshipPolicyScope";
import { CampaignRelationshipRules } from "./CampaignRelationshipRules";
import { CampaignRelationshipScore } from "./CampaignRelationshipScore";
import { CampaignRelationshipScores } from "./CampaignRelationshipScores";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Resources related to a campaign.
 */
export class CampaignRelationships {
  /**
   * The score of the campaign, returned with `include=scores`. The resource is in `included`.
   */
  "campaignScore"?: CampaignRelationshipScore;
  /**
   * The policy scope of the campaign, set when the campaign has a scope. The resource is in `included`.
   */
  "policyScope"?: CampaignRelationshipPolicyScope;
  /**
   * The score of each rule of the campaign that has one, returned with `include=scores`. The resources are in `included`.
   */
  "ruleScores"?: CampaignRelationshipScores;
  /**
   * The rules of the campaign.
   */
  "rules"?: CampaignRelationshipRules;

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
    campaignScore: {
      baseName: "campaign_score",
      type: "CampaignRelationshipScore",
    },
    policyScope: {
      baseName: "policy_scope",
      type: "CampaignRelationshipPolicyScope",
    },
    ruleScores: {
      baseName: "rule_scores",
      type: "CampaignRelationshipScores",
    },
    rules: {
      baseName: "rules",
      type: "CampaignRelationshipRules",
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
    return CampaignRelationships.attributeTypeMap;
  }

  public constructor() {}
}
