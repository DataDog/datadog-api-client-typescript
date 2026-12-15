import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { ProductAnalyticsSankeyDefinition } from "./ProductAnalyticsSankeyDefinition";
import { ProductAnalyticsSankeySearch } from "./ProductAnalyticsSankeySearch";
import { ProductAnalyticsSankeyTime } from "./ProductAnalyticsSankeyTime";

/**
 * Attributes of a Sankey request.
 */
export class ProductAnalyticsSankeyRequestAttributes {
  /**
   * The shape of the Sankey diagram: the step it is anchored on and how many steps to show.
   * Set at most one of `source` or `target` to a step, and send the other one as an empty string.
   * Setting both returns `Invalid Sankey Mode`. Leaving both empty starts the diagram from any view.
   * Each column of the diagram lists view names.
   */
  "definition": ProductAnalyticsSankeyDefinition;
  /**
   * Selects the sessions a Sankey diagram is built from.
   */
  "search": ProductAnalyticsSankeySearch;
  /**
   * The time window a Sankey query covers.
   */
  "time": ProductAnalyticsSankeyTime;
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
    definition: {
      baseName: "definition",
      type: "ProductAnalyticsSankeyDefinition",
      required: true,
    },
    search: {
      baseName: "search",
      type: "ProductAnalyticsSankeySearch",
      required: true,
    },
    time: {
      baseName: "time",
      type: "ProductAnalyticsSankeyTime",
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
    return ProductAnalyticsSankeyRequestAttributes.attributeTypeMap;
  }

  public constructor() {}
}
