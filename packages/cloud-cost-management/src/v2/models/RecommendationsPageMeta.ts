import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { CostRecommendationWindow } from "./CostRecommendationWindow";
import { RecommendationsPageMetaPage } from "./RecommendationsPageMetaPage";

/**
 * Top-level JSON:API meta object for paginated cost recommendation responses.
 */
export class RecommendationsPageMeta {
  /**
   * Pagination metadata for a page of cost recommendations.
   */
  "page"?: RecommendationsPageMetaPage;
  /**
   * The status view applied to the recommendations.
   */
  "view"?: string;
  /**
   * The time range read: the request's `from` and `to` resolved to the millisecond (a fractional
   * time rounds up), or their defaults. The range includes the events with `from` <= timestamp < `to`.
   */
  "window"?: CostRecommendationWindow;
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
    page: {
      baseName: "page",
      type: "RecommendationsPageMetaPage",
    },
    view: {
      baseName: "view",
      type: "string",
    },
    window: {
      baseName: "window",
      type: "CostRecommendationWindow",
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
    return RecommendationsPageMeta.attributeTypeMap;
  }

  public constructor() {}
}
