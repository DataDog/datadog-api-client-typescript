import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * The value to use for spans that don't have the facet used to group by.
 * Spans that lack the facet are left out of the results unless this is set.
 * With several group-by entries, only spans that carry every facet without a `missing` value are counted,
 * so a combined grouping can come back empty.
 */
export type SpansGroupByMissing = string | number | UnparsedObject;
