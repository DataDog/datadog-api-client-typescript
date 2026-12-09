/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The value to use for logs that don't have the facet used to group by.
 * Logs that lack the facet are left out of the results unless this is set.
 * With several group-by entries, only logs that carry every facet without a `missing` value are counted,
 * so a combined grouping can come back empty.
 */

export type LogsGroupByMissing = string | number | UnparsedObject;
