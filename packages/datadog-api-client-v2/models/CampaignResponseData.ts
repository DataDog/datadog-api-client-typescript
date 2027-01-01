/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CampaignMeta } from "./CampaignMeta";
import { CampaignRelationships } from "./CampaignRelationships";
import { CampaignResponseAttributes } from "./CampaignResponseAttributes";
import { CampaignType } from "./CampaignType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Campaign data.
 */
export class CampaignResponseData {
  /**
   * Campaign attributes.
   */
  "attributes": CampaignResponseAttributes;
  /**
   * The unique ID of the campaign.
   */
  "id": string;
  /**
   * Counts for the campaign, returned with `include_meta=true`. Counts can lag a few minutes behind a change to the campaign or its rules.
   */
  "meta"?: CampaignMeta;
  /**
   * Resources related to a campaign.
   */
  "relationships"?: CampaignRelationships;
  /**
   * The JSON:API type for campaigns.
   */
  "type": CampaignType;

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
    attributes: {
      baseName: "attributes",
      type: "CampaignResponseAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "CampaignMeta",
    },
    relationships: {
      baseName: "relationships",
      type: "CampaignRelationships",
    },
    type: {
      baseName: "type",
      type: "CampaignType",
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
    return CampaignResponseData.attributeTypeMap;
  }

  public constructor() {}
}
