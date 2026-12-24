/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ApmRecommendationsStreamQuery } from "./ApmRecommendationsStreamQuery";
import { AuditStreamQuery } from "./AuditStreamQuery";
import { BasicListStreamQuery } from "./BasicListStreamQuery";
import { DoraListStreamQuery } from "./DoraListStreamQuery";
import { EventsPlatformListStreamQuery } from "./EventsPlatformListStreamQuery";
import { EventStreamQuery } from "./EventStreamQuery";
import { IndexedListStreamQuery } from "./IndexedListStreamQuery";
import { LogsPatternStreamQuery } from "./LogsPatternStreamQuery";
import { LogsStreamQuery } from "./LogsStreamQuery";
import { LogsTransactionStreamQuery } from "./LogsTransactionStreamQuery";
import { PatternListStreamQuery } from "./PatternListStreamQuery";
import { RumStreamQuery } from "./RumStreamQuery";
import { TraceStreamQuery } from "./TraceStreamQuery";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Query union for event-list stream widget requests.
 */

export type ListStreamQuery =
  | EventsPlatformListStreamQuery
  | LogsStreamQuery
  | LogsPatternStreamQuery
  | LogsTransactionStreamQuery
  | AuditStreamQuery
  | TraceStreamQuery
  | IndexedListStreamQuery
  | EventStreamQuery
  | PatternListStreamQuery
  | RumStreamQuery
  | BasicListStreamQuery
  | ApmRecommendationsStreamQuery
  | DoraListStreamQuery
  | UnparsedObject;
