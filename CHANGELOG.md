# CHANGELOG

## 1.66.0/2026-12-17

### Fixed
* Document cloud configuration read permissions on entity prerequisite endpoints [#6255](https://github.com/DataDog/datadog-api-client-typescript/pull/6255)
* Add from and to query parameters to AggregateCases [#6239](https://github.com/DataDog/datadog-api-client-typescript/pull/6239)
* Make name optional in APIKeyUpdateAttributes [#6216](https://github.com/DataDog/datadog-api-client-typescript/pull/6216)
* Use JSONAPIErrorResponse for 400 and 404 responses on key and token endpoints [#6209](https://github.com/DataDog/datadog-api-client-typescript/pull/6209)
* Align API key and service account token request schemas with keys-public [#6208](https://github.com/DataDog/datadog-api-client-typescript/pull/6208)
* Document 409 Conflict on CreateRUMApplication [#6183](https://github.com/DataDog/datadog-api-client-typescript/pull/6183)
* Update RUM Performance Timeseries docs [#6179](https://github.com/DataDog/datadog-api-client-typescript/pull/6179)
* Document more Application Security WAF behaviour as served [#6177](https://github.com/DataDog/datadog-api-client-typescript/pull/6177)
* Remove a stray space in the RetentionFilterWithoutAttributes description [#6159](https://github.com/DataDog/datadog-api-client-typescript/pull/6159)
* Document 400 on the WAF policy DELETE for Datadog-managed policies [#6158](https://github.com/DataDog/datadog-api-client-typescript/pull/6158)
* Remove ListMetricMetadata 5xx responses and qualify omitted metrics [#6156](https://github.com/DataDog/datadog-api-client-typescript/pull/6156)
* Publish dem_journey_write on RUM operation strong link writes [#6147](https://github.com/DataDog/datadog-api-client-typescript/pull/6147)
* Document 500 and 503 responses for ListMetricMetadata [#6142](https://github.com/DataDog/datadog-api-client-typescript/pull/6142)
* Fix x-permission on critical asset operations [#6140](https://github.com/DataDog/datadog-api-client-typescript/pull/6140)
* Add recurrence.end and deprecate until in Synthetics downtime response [#6102](https://github.com/DataDog/datadog-api-client-typescript/pull/6102)
* Fix validate response organization UUID drift [#6097](https://github.com/DataDog/datadog-api-client-typescript/pull/6097)
* Fix inaccurate RUM API descriptions and examples [#6086](https://github.com/DataDog/datadog-api-client-typescript/pull/6086)
* Document postmortem attachment cells as Notebooks API cells [#6079](https://github.com/DataDog/datadog-api-client-typescript/pull/6079)
* Add per-site On-Call host note to On-Call Paging API intro [#6078](https://github.com/DataDog/datadog-api-client-typescript/pull/6078)
* Fix Containers, Container Images and Processes response schemas to match live responses [#6074](https://github.com/DataDog/datadog-api-client-typescript/pull/6074)
* Add operation and execution_context RUM retention filter event types [#6072](https://github.com/DataDog/datadog-api-client-typescript/pull/6072)
* Document the SIEM Entities permissions of the integration config endpoints [#6058](https://github.com/DataDog/datadog-api-client-typescript/pull/6058)
* Use JSONAPIErrorResponse for 429 TooManyRequestsResponse schemas [#6046](https://github.com/DataDog/datadog-api-client-typescript/pull/6046)
* Fix OpenAPI spec drift on ListEntityRiskScores [#6030](https://github.com/DataDog/datadog-api-client-typescript/pull/6030)
* Fix listSecurityMonitoringRules response drift [#6025](https://github.com/DataDog/datadog-api-client-typescript/pull/6025)
* Fix the 403 response schema for feature flag history [#6000](https://github.com/DataDog/datadog-api-client-typescript/pull/6000)

### Changed
* Add expiry to AI Gateway model groups [#6247](https://github.com/DataDog/datadog-api-client-typescript/pull/6247)
* Document template_id on Work Management Jira and ServiceNow ticket creation [#6195](https://github.com/DataDog/datadog-api-client-typescript/pull/6195)
* Update Work Management project settings and automation rules for integration templates [#6194](https://github.com/DataDog/datadog-api-client-typescript/pull/6194)
* Document actions permission and remove blocking attribute on CSM Threats agent rules [#6180](https://github.com/DataDog/datadog-api-client-typescript/pull/6180)
* Document 404 response of GetRumQuotaConfig [#6178](https://github.com/DataDog/datadog-api-client-typescript/pull/6178)
* Document the 10,000-group limit for RUM aggregate group-by [#6170](https://github.com/DataDog/datadog-api-client-typescript/pull/6170)
* Allow changing an AI Gateway budget's scope [#6167](https://github.com/DataDog/datadog-api-client-typescript/pull/6167)
* [WIF-195] Generate the standard-library-only Go auth/oidc/token package [#6154](https://github.com/DataDog/datadog-api-client-typescript/pull/6154)
* Graduate Agent Observability custom evaluator config endpoints to /api/v2 [#6122](https://github.com/DataDog/datadog-api-client-typescript/pull/6122)
* Fix arm-api spec drift for ServerlessFunctionCode asset type and SBOM metadata bom-ref [#6119](https://github.com/DataDog/datadog-api-client-typescript/pull/6119)
* Type RUM application IDs as UUID [#6108](https://github.com/DataDog/datadog-api-client-typescript/pull/6108)
* Return the union of success response types from TypeScript client methods [#6103](https://github.com/DataDog/datadog-api-client-typescript/pull/6103)
* Add time windows and projection to cost recommendations search [#6092](https://github.com/DataDog/datadog-api-client-typescript/pull/6092)
* Document Application Security WAF custom rules, exclusion filters and policies as served [#6039](https://github.com/DataDog/datadog-api-client-typescript/pull/6039)
* Mark RUM source maps endpoints as stable and opt-in into pup [#6023](https://github.com/DataDog/datadog-api-client-typescript/pull/6023)
* Enable RUM managed archives and retention quotas BDD scenarios [#6022](https://github.com/DataDog/datadog-api-client-typescript/pull/6022)
* Uppercase RUM acronym in tags, operationIds and schemas [#5871](https://github.com/DataDog/datadog-api-client-typescript/pull/5871)

### Added
* Add dynamic_recipients to Monitor Notification Rule [#6246](https://github.com/DataDog/datadog-api-client-typescript/pull/6246)
* Promote team hierarchy members endpoint to general availability [#6244](https://github.com/DataDog/datadog-api-client-typescript/pull/6244)
* Add xsiam destination to Observability Pipelines spec [#6243](https://github.com/DataDog/datadog-api-client-typescript/pull/6243)
* Add metric tag aggregation rule and estimate endpoints in preview [#6242](https://github.com/DataDog/datadog-api-client-typescript/pull/6242)
* Add request header selection to Observability Pipelines HTTP server and OpenTelemetry sources [#6240](https://github.com/DataDog/datadog-api-client-typescript/pull/6240)
* Document On-Call team routing transformations [#6238](https://github.com/DataDog/datadog-api-client-typescript/pull/6238)
* Add AI Guard filter type to APM retention filters [#6230](https://github.com/DataDog/datadog-api-client-typescript/pull/6230)
* Add Preview Fleet Automation configuration policy v2 API [#6227](https://github.com/DataDog/datadog-api-client-typescript/pull/6227)
* Add Integration Accounts v2 API for Azure OpenAI [#6222](https://github.com/DataDog/datadog-api-client-typescript/pull/6222)
* Document recommendation in the deployment gate evaluation result [#6221](https://github.com/DataDog/datadog-api-client-typescript/pull/6221)
* Document hosts resource in APIKeyResponseIncludedItem [#6215](https://github.com/DataDog/datadog-api-client-typescript/pull/6215)
* Add Telemetry Quotas API in Preview [#6207](https://github.com/DataDog/datadog-api-client-typescript/pull/6207)
* Add Application Security API data scanner endpoints in Preview [#6202](https://github.com/DataDog/datadog-api-client-typescript/pull/6202)
* Move Entity Risks /contributors endpoint into preview [#6201](https://github.com/DataDog/datadog-api-client-typescript/pull/6201)
* publish saved-filter archive API [#6200](https://github.com/DataDog/datadog-api-client-typescript/pull/6200)
* Add attributes on work item create and sync insight and custom attribute enums [#6199](https://github.com/DataDog/datadog-api-client-typescript/pull/6199)
* Add Integration Accounts v2 API for OpenAI Audit Logs [#6197](https://github.com/DataDog/datadog-api-client-typescript/pull/6197)
* Add GeoIP processing configuration endpoints [#6192](https://github.com/DataDog/datadog-api-client-typescript/pull/6192)
* Add the get remediation group endpoint as unstable [#6184](https://github.com/DataDog/datadog-api-client-typescript/pull/6184)
* Document root causes in the deployment gate evaluation result [#6182](https://github.com/DataDog/datadog-api-client-typescript/pull/6182)
* Make Event Pipelines API public with BDD scenarios [#6174](https://github.com/DataDog/datadog-api-client-typescript/pull/6174)
* Add AI Gateway budget restriction policies and private usage [#6172](https://github.com/DataDog/datadog-api-client-typescript/pull/6172)
* Add default_work_type_id to Work Management project schemas [#6163](https://github.com/DataDog/datadog-api-client-typescript/pull/6163)
* Declare work item fields, timeline content and statuses endpoint [#6162](https://github.com/DataDog/datadog-api-client-typescript/pull/6162)
* Add intake mapping workload capabilities and AWS intake mapping update endpoint [#6161](https://github.com/DataDog/datadog-api-client-typescript/pull/6161)
* Add the cost recommendations aggregate endpoint [#6157](https://github.com/DataDog/datadog-api-client-typescript/pull/6157)
* Add Code Security to the Sensitive Data Scanner target group routes [#6152](https://github.com/DataDog/datadog-api-client-typescript/pull/6152)
* Publish the Bits Security Analyst situational knowledge API [#6145](https://github.com/DataDog/datadog-api-client-typescript/pull/6145)
* Publish the Bits Security Analyst skills API [#6144](https://github.com/DataDog/datadog-api-client-typescript/pull/6144)
* Publish the Bits Security Analyst global knowledge API [#6143](https://github.com/DataDog/datadog-api-client-typescript/pull/6143)
* Add retirement_date to AI Gateway model metadata [#6139](https://github.com/DataDog/datadog-api-client-typescript/pull/6139)
* Promote list and get On-Call teams operations to public [#6135](https://github.com/DataDog/datadog-api-client-typescript/pull/6135)
* Add fallback status codes to AI Gateway routing rules [#6134](https://github.com/DataDog/datadog-api-client-typescript/pull/6134)
* Add AWS managed policy validation endpoint [#6133](https://github.com/DataDog/datadog-api-client-typescript/pull/6133)
* Add metadata to LLMObsSpanEvaluationMetric [#6131](https://github.com/DataDog/datadog-api-client-typescript/pull/6131)
* Add intake mapping workload capabilities and AWS intake mapping update endpoint [#6130](https://github.com/DataDog/datadog-api-client-typescript/pull/6130)
* New endpoints for finding notification rules [#6129](https://github.com/DataDog/datadog-api-client-typescript/pull/6129)
* Add Create a saved filter and List saved filters endpoints [#6128](https://github.com/DataDog/datadog-api-client-typescript/pull/6128)
* Add optional UI rendering metadata for Observability Pipelines [#6113](https://github.com/DataDog/datadog-api-client-typescript/pull/6113)
* Add the GPU Benchmarks API in Preview [#6107](https://github.com/DataDog/datadog-api-client-typescript/pull/6107)
* Add assertVideoPlaying as a new Synthetics browser step type [#6099](https://github.com/DataDog/datadog-api-client-typescript/pull/6099)
* Add cloud_run_job and cloud_run_worker_pool to GCP monitored resource types [#6096](https://github.com/DataDog/datadog-api-client-typescript/pull/6096)
* Add log coverage to Cloud SIEM batch migration resources [#6094](https://github.com/DataDog/datadog-api-client-typescript/pull/6094)
* Update documentation for Observability Pipelines CrowdStrike FDR visibility timeout setting [#6091](https://github.com/DataDog/datadog-api-client-typescript/pull/6091)
* Add new attributes to Bits Security Analyst investigations [#6089](https://github.com/DataDog/datadog-api-client-typescript/pull/6089)
* Generate Pup action execution policy commands [#6085](https://github.com/DataDog/datadog-api-client-typescript/pull/6085)
* Add periodic Kubernetes cluster autoscaling recommendations to public SDKs [#6084](https://github.com/DataDog/datadog-api-client-typescript/pull/6084)
* Add run_as to v2 downtime create/update and return it as user principals [#6080](https://github.com/DataDog/datadog-api-client-typescript/pull/6080)
* Document variants and Terraform attribution on feature flag updates [#6076](https://github.com/DataDog/datadog-api-client-typescript/pull/6076)
* Add Terraform ownership status to Feature Flags environment responses [#6070](https://github.com/DataDog/datadog-api-client-typescript/pull/6070)
* Add bundle_config.enabled to Monitor Notification Rule [#6069](https://github.com/DataDog/datadog-api-client-typescript/pull/6069)
* Publish stable RUM session timeseries API with Code Exec and Pup [#6060](https://github.com/DataDog/datadog-api-client-typescript/pull/6060)
* Promote the RUM retention filter suggestions API from private to public [#6040](https://github.com/DataDog/datadog-api-client-typescript/pull/6040)
* Add AI Guard to the Sensitive Data Scanner target group routes [#6024](https://github.com/DataDog/datadog-api-client-typescript/pull/6024)
* Document generated metrics in the Get a list of metrics response [#6009](https://github.com/DataDog/datadog-api-client-typescript/pull/6009)
* Add score direction to Agent Observability experiment metrics [#5979](https://github.com/DataDog/datadog-api-client-typescript/pull/5979)
* Add Integration Accounts v2 API for OpenAI Usage and Costs [#5957](https://github.com/DataDog/datadog-api-client-typescript/pull/5957)
* Add Integration Accounts v2 API for OpenAI Model Inference [#5956](https://github.com/DataDog/datadog-api-client-typescript/pull/5956)
* Add ListMetricMetadata endpoint GET /api/v2/metrics/metadata as a preview [#5909](https://github.com/DataDog/datadog-api-client-typescript/pull/5909)
* Add Bits Security Analyst investigation create endpoint [#5887](https://github.com/DataDog/datadog-api-client-typescript/pull/5887)
* Add bits_deployment_analysis Deployment Gates rule type [#5811](https://github.com/DataDog/datadog-api-client-typescript/pull/5811)
* Add project_filter_configs to v2 GCP API [#5753](https://github.com/DataDog/datadog-api-client-typescript/pull/5753)
* Document Feature Flag updates and approvals [#5739](https://github.com/DataDog/datadog-api-client-typescript/pull/5739)

### Removed
* Remove retired Usage Metering hourly and custom reports endpoints [#6212](https://github.com/DataDog/datadog-api-client-typescript/pull/6212)
* Remove deprecated Change Management API [#6117](https://github.com/DataDog/datadog-api-client-typescript/pull/6117)

### Deprecated
* Move the sunset of the legacy Workload Protection agent rule read endpoints to 2026-12-16 [#6132](https://github.com/DataDog/datadog-api-client-typescript/pull/6132)
* Retain deprecated per-run alerting fields and document enablement [#6101](https://github.com/DataDog/datadog-api-client-typescript/pull/6101)

## 1.65.0/2026-12-08

### Fixed
* Support AWS and Azure execution policy models [#6066](https://github.com/DataDog/datadog-api-client-typescript/pull/6066)
* Allow implicit set keys in UpdateDatastoreItem item_changes [#6063](https://github.com/DataDog/datadog-api-client-typescript/pull/6063)
* Correct IoC Explorer error response schemas [#6056](https://github.com/DataDog/datadog-api-client-typescript/pull/6056)
* Clarify scan-size estimation in the Archive Search overview [#6054](https://github.com/DataDog/datadog-api-client-typescript/pull/6054)
* Clarify scan-size estimation for Create an Archive Search [#6053](https://github.com/DataDog/datadog-api-client-typescript/pull/6053)
* Match postmortem template timestamp fields to the API response [#6052](https://github.com/DataDog/datadog-api-client-typescript/pull/6052)
* Fix advertised Journey API permissions [#6051](https://github.com/DataDog/datadog-api-client-typescript/pull/6051)
* CCM Align budget identifiers and nested anomaly validation [#6029](https://github.com/DataDog/datadog-api-client-typescript/pull/6029)
* Enable RUM teams ownership BDD scenarios and drop unreachable batch 409 [#6019](https://github.com/DataDog/datadog-api-client-typescript/pull/6019)
* Document type measure for RUM aggregate sort and same type computes [#6015](https://github.com/DataDog/datadog-api-client-typescript/pull/6015)
* Document permissions for Workload Protection agent rule and policy endpoints [#5987](https://github.com/DataDog/datadog-api-client-typescript/pull/5987)
* Document historical job definition fields returned by SIEM historical jobs API [#5983](https://github.com/DataDog/datadog-api-client-typescript/pull/5983)
* Add hasCase and cases to security signal triage update response [#5981](https://github.com/DataDog/datadog-api-client-typescript/pull/5981)
* Fix Cloud Cost Management commitments response schemas [#5977](https://github.com/DataDog/datadog-api-client-typescript/pull/5977)
* Improve token descriptions for Claude Compliance, ChatGPT Enterprise, and OpenAI Codex [#5971](https://github.com/DataDog/datadog-api-client-typescript/pull/5971)
* Document permissions on Product Analytics audience operations [#5969](https://github.com/DataDog/datadog-api-client-typescript/pull/5969)
* Fix Work Management API permission metadata [#5945](https://github.com/DataDog/datadog-api-client-typescript/pull/5945)
* Document extra fields in cost recommendations [#5943](https://github.com/DataDog/datadog-api-client-typescript/pull/5943)
* Add RUM API permissions for operation strong links and sdk remote config [#5922](https://github.com/DataDog/datadog-api-client-typescript/pull/5922)
* Document RUM retention filter metadata and undo created filters in BDD tests [#5918](https://github.com/DataDog/datadog-api-client-typescript/pull/5918)
* Mark metric volume attributes as nullable in ListVolumesByMetricName [#5905](https://github.com/DataDog/datadog-api-client-typescript/pull/5905)
* Fix CSM Threats agent rule error response schemas [#5903](https://github.com/DataDog/datadog-api-client-typescript/pull/5903)
* Document QueryAggregatedLongTasks input bounds and response types [#5899](https://github.com/DataDog/datadog-api-client-typescript/pull/5899)
* Document QueryAggregatedWaterfall input bounds and response caps [#5898](https://github.com/DataDog/datadog-api-client-typescript/pull/5898)
* Document rum-query insight criteria bounds [#5877](https://github.com/DataDog/datadog-api-client-typescript/pull/5877)
* Fix 400 and 404 error schemas for Integration Accounts v2 APIs [#5867](https://github.com/DataDog/datadog-api-client-typescript/pull/5867)
* Document Custom Costs ai_provider, preview reason and error format [#5856](https://github.com/DataDog/datadog-api-client-typescript/pull/5856)
* Allow null fields in the GetMetricMetadata response [#5846](https://github.com/DataDog/datadog-api-client-typescript/pull/5846)
* Document the required Seats API user access scope [#5842](https://github.com/DataDog/datadog-api-client-typescript/pull/5842)
* Align Tag Rules API documentation with backend behavior [#5803](https://github.com/DataDog/datadog-api-client-typescript/pull/5803)
* Use a valid PNG in status page image examples [#5791](https://github.com/DataDog/datadog-api-client-typescript/pull/5791)
* Add missing fields to OCI tenancy config response schema [#5745](https://github.com/DataDog/datadog-api-client-typescript/pull/5745)
* Document 409 Conflict response on Logs Pipelines write endpoints [#5741](https://github.com/DataDog/datadog-api-client-typescript/pull/5741)
* Document cost onboarding fields and fix timestamp and query schemas [#5721](https://github.com/DataDog/datadog-api-client-typescript/pull/5721)
* Correct Observability Pipelines schema drift [#5667](https://github.com/DataDog/datadog-api-client-typescript/pull/5667)
* Fix On-Call notification channel response metadata [#5660](https://github.com/DataDog/datadog-api-client-typescript/pull/5660)
* Fix GetBudget error response schema to JSONAPI errors [#5646](https://github.com/DataDog/datadog-api-client-typescript/pull/5646)
* Fix rum-audience-management spec drift against service behavior [#5638](https://github.com/DataDog/datadog-api-client-typescript/pull/5638)
* Fix GetCommitments CommitmentList response schema [#5630](https://github.com/DataDog/datadog-api-client-typescript/pull/5630)
* Fix LLM Obs custom evaluator provider names and add deterministic provider [#5616](https://github.com/DataDog/datadog-api-client-typescript/pull/5616)
* Fix request examples and document request validation for cost recommendations search [#5614](https://github.com/DataDog/datadog-api-client-typescript/pull/5614)
* Document RUM-based metrics API behavior and constraints [#5598](https://github.com/DataDog/datadog-api-client-typescript/pull/5598)
* Fix Feature Flags variant request and response schemas [#5594](https://github.com/DataDog/datadog-api-client-typescript/pull/5594)
* Document errors and page size limits for cost recommendations search [#5580](https://github.com/DataDog/datadog-api-client-typescript/pull/5580)
* Document RUM applications, events and aggregate endpoints [#5568](https://github.com/DataDog/datadog-api-client-typescript/pull/5568)
* Use WIF URLs for cloud authentication mappings [#5560](https://github.com/DataDog/datadog-api-client-typescript/pull/5560)
* Do not default metric aggregation in API clients [#5549](https://github.com/DataDog/datadog-api-client-typescript/pull/5549)
* Align RUM operations spec with responses [#5548](https://github.com/DataDog/datadog-api-client-typescript/pull/5548)
* Fix GetTraceByID include_fields example to use resource instead of resource_name [#5538](https://github.com/DataDog/datadog-api-client-typescript/pull/5538)
* Fix static analysis analyze request and custom rule response spec drift [#5532](https://github.com/DataDog/datadog-api-client-typescript/pull/5532)
* Align RUM applications and events spec with responses [#5521](https://github.com/DataDog/datadog-api-client-typescript/pull/5521)
* Document sourcemaps symbol_type and debug_id lookup [#5516](https://github.com/DataDog/datadog-api-client-typescript/pull/5516)
* Add missing Org Connection connection types to API specs  [#5508](https://github.com/DataDog/datadog-api-client-typescript/pull/5508)
* Document role template permission relationship in List Role Templates API  [#5504](https://github.com/DataDog/datadog-api-client-typescript/pull/5504)
* Document Processes API time window, retention, and filter semantics [#5476](https://github.com/DataDog/datadog-api-client-typescript/pull/5476)
* Fix NDM listdevices response spec drift [#5462](https://github.com/DataDog/datadog-api-client-typescript/pull/5462)
* Correct logs search maximum page size to 5000 [#5450](https://github.com/DataDog/datadog-api-client-typescript/pull/5450)
* Document missing response fields for the v1 Query timeseries points endpoint [#5448](https://github.com/DataDog/datadog-api-client-typescript/pull/5448)
* Document requestId in v1 logs search responses [#5432](https://github.com/DataDog/datadog-api-client-typescript/pull/5432)
* Validate all source map response kinds with exclusive variants [#5418](https://github.com/DataDog/datadog-api-client-typescript/pull/5418)
* Accept WASM and Portable PDB source map kinds [#5417](https://github.com/DataDog/datadog-api-client-typescript/pull/5417)
* Remove discriminator and anyOf usage [#5401](https://github.com/DataDog/datadog-api-client-typescript/pull/5401)
* Fix documented permissions for AWS CCM config mutations [#5395](https://github.com/DataDog/datadog-api-client-typescript/pull/5395)
* Allow null default_value in governance control parameter definitions [#5338](https://github.com/DataDog/datadog-api-client-typescript/pull/5338)
* Remove bearer token auth from the CreateEvent intake endpoint [#5330](https://github.com/DataDog/datadog-api-client-typescript/pull/5330)
* Clarify the Archive Search tag description [#5301](https://github.com/DataDog/datadog-api-client-typescript/pull/5301)
* Fix Workload Protection policy creation success response to 201 Created [#5287](https://github.com/DataDog/datadog-api-client-typescript/pull/5287)
* Document DDSQL query permissions and OAuth scope [#5242](https://github.com/DataDog/datadog-api-client-typescript/pull/5242)
* Specify UUID format for Databricks Private Action Runner connection fields [#5216](https://github.com/DataDog/datadog-api-client-typescript/pull/5216)
* CCM Recommendations API - Re-add filter request attribute and fix sort examples [#5185](https://github.com/DataDog/datadog-api-client-typescript/pull/5185)
* Automation pipelines require ID in updates and use different request/response schemas [#5052](https://github.com/DataDog/datadog-api-client-typescript/pull/5052)
* RUM Rename feature to journey strong link to link in comments and desc [#4992](https://github.com/DataDog/datadog-api-client-typescript/pull/4992)
* Document missing limitations and 409 response for org disable endpoint [#4691](https://github.com/DataDog/datadog-api-client-typescript/pull/4691)

### Added
* Add results_url to the Archive Search response [#6059](https://github.com/DataDog/datadog-api-client-typescript/pull/6059)
* Document the lifecycle include of the error tracking issue API [#6049](https://github.com/DataDog/datadog-api-client-typescript/pull/6049)
* Document the cloud VM grouping definition in the search remediation groups endpoint [#6047](https://github.com/DataDog/datadog-api-client-typescript/pull/6047)
* Document Deployment Gates rule evidence fields and ignore internal request fields [#6037](https://github.com/DataDog/datadog-api-client-typescript/pull/6037)
* Add Code Security IaC custom rules Public API [#6036](https://github.com/DataDog/datadog-api-client-typescript/pull/6036)
* Add preview Custom OIDC intake mapping APIs [#6034](https://github.com/DataDog/datadog-api-client-typescript/pull/6034)
* Add `cud_metadata_config` to Google Cloud Usage Cost config create and update requests [#6031](https://github.com/DataDog/datadog-api-client-typescript/pull/6031)
* Document insights on Case Management work item create and read [#6026](https://github.com/DataDog/datadog-api-client-typescript/pull/6026)
* Add subject authorization settings to Feature Flag environments [#6010](https://github.com/DataDog/datadog-api-client-typescript/pull/6010)
* Add AI Gateway model update and delete endpoints that take the canonical ID as a query parameter [#6008](https://github.com/DataDog/datadog-api-client-typescript/pull/6008)
* Remove the cloud VM grouping definition and document owners in the search remediation groups docs [#5999](https://github.com/DataDog/datadog-api-client-typescript/pull/5999)
* Add AI Gateway model pricing endpoints that take the canonical ID as a query parameter [#5997](https://github.com/DataDog/datadog-api-client-typescript/pull/5997)
* Mark Deployment Gates API endpoints as stable [#5993](https://github.com/DataDog/datadog-api-client-typescript/pull/5993)
* Add pagination to the Agent Health issues API and promote it to general availability [#5989](https://github.com/DataDog/datadog-api-client-typescript/pull/5989)
* Add Integration Accounts v2 API for GitHub Costs [#5973](https://github.com/DataDog/datadog-api-client-typescript/pull/5973)
* Document rate-limit headers on the shared 429 responses [#5967](https://github.com/DataDog/datadog-api-client-typescript/pull/5967)
* Add the search remediation groups endpoint as unstable [#5952](https://github.com/DataDog/datadog-api-client-typescript/pull/5952)
* Document denied_environments in the saved-filter 403 [#5939](https://github.com/DataDog/datadog-api-client-typescript/pull/5939)
* Add Model Lab project owner endpoints [#5935](https://github.com/DataDog/datadog-api-client-typescript/pull/5935)
* Add VRL sample and DD logs route name [#5932](https://github.com/DataDog/datadog-api-client-typescript/pull/5932)
* Add CrowdStrike FDR source to Observability Pipelines [#5930](https://github.com/DataDog/datadog-api-client-typescript/pull/5930)
* Add platform_settings.snowflake.warehouse to data quality monitor options [#5928](https://github.com/DataDog/datadog-api-client-typescript/pull/5928)
* Add Integration Accounts v2 API for Anthropic Usage and Costs [#5924](https://github.com/DataDog/datadog-api-client-typescript/pull/5924)
* Add optional color palette to scatterplot widget definition [#5920](https://github.com/DataDog/datadog-api-client-typescript/pull/5920)
* Publish HCP Terraform persona mapping API [#5914](https://github.com/DataDog/datadog-api-client-typescript/pull/5914)
* Add run_as to v2 downtime create/update and return it as user principals [#5912](https://github.com/DataDog/datadog-api-client-typescript/pull/5912)
* Add name to Observability Pipelines parse_grok include-based rules [#5907](https://github.com/DataDog/datadog-api-client-typescript/pull/5907)
* Document bucketing_mode on feature flag responses [#5901](https://github.com/DataDog/datadog-api-client-typescript/pull/5901)
* Add the bandit writes, lifecycle and policy history to the Experiments API [#5895](https://github.com/DataDog/datadog-api-client-typescript/pull/5895)
* Document rate-limit headers on the shared 429 responses [#5893](https://github.com/DataDog/datadog-api-client-typescript/pull/5893)
* Expose EVSI forecast context in experiment results [#5875](https://github.com/DataDog/datadog-api-client-typescript/pull/5875)
* Add Integration Accounts v2 API for Claude Compliance [#5869](https://github.com/DataDog/datadog-api-client-typescript/pull/5869)
* Add user outreach policy endpoints to the Bits Security Analyst API [#5866](https://github.com/DataDog/datadog-api-client-typescript/pull/5866)
* Add AWS IAM Identity Center entity context sync configurations [#5861](https://github.com/DataDog/datadog-api-client-typescript/pull/5861)
* Add Integration Accounts v2 API for CoreWeave [#5859](https://github.com/DataDog/datadog-api-client-typescript/pull/5859)
* Align the Agent Health issues list response schema with the implementation [#5850](https://github.com/DataDog/datadog-api-client-typescript/pull/5850)
* Add AI Gateway capture override permissions and hidden preview metadata [#5844](https://github.com/DataDog/datadog-api-client-typescript/pull/5844)
* Document mute fields in List indicators of compromise response [#5830](https://github.com/DataDog/datadog-api-client-typescript/pull/5830)
* Document AI Gateway budget, provider, and model catalog fields [#5828](https://github.com/DataDog/datadog-api-client-typescript/pull/5828)
* Document AI Gateway policy visibility and safe membership updates [#5827](https://github.com/DataDog/datadog-api-client-typescript/pull/5827)
* Add aastra job status and job duration fields to data-jobs monitor queries [#5819](https://github.com/DataDog/datadog-api-client-typescript/pull/5819)
* Document the SnoozeIssue preview endpoint for Error Tracking [#5815](https://github.com/DataDog/datadog-api-client-typescript/pull/5815)
* Add the bandit reads to the Experiments API [#5807](https://github.com/DataDog/datadog-api-client-typescript/pull/5807)
* Add per-flag coverage to Code Coverage summary responses [#5805](https://github.com/DataDog/datadog-api-client-typescript/pull/5805)
* Add Sensitive Data Scanner group endpoints for LLM Observability [#5799](https://github.com/DataDog/datadog-api-client-typescript/pull/5799)
* Document the GetIssueImpact preview endpoint for Error Tracking [#5797](https://github.com/DataDog/datadog-api-client-typescript/pull/5797)
* Add missing AI Gateway model operations [#5795](https://github.com/DataDog/datadog-api-client-typescript/pull/5795)
* Document oversized metric tag configuration errors [#5789](https://github.com/DataDog/datadog-api-client-typescript/pull/5789)
* Add dashboard archived_at timestamp to schema [#5787](https://github.com/DataDog/datadog-api-client-typescript/pull/5787)
* Register data product ownership routes privately [#5777](https://github.com/DataDog/datadog-api-client-typescript/pull/5777)
* Document min_cluster_size on LLM Observability topic discovery configs [#5775](https://github.com/DataDog/datadog-api-client-typescript/pull/5775)
* Add workload_hardening to security monitoring rule types [#5771](https://github.com/DataDog/datadog-api-client-typescript/pull/5771)
* Add POST /api/v2/on-call/pages/page_id/comments endpoint [#5765](https://github.com/DataDog/datadog-api-client-typescript/pull/5765)
* Accept native histogram types in metric tag configurations [#5763](https://github.com/DataDog/datadog-api-client-typescript/pull/5763)
* Expose Error Tracking usage in the billable summary [#5762](https://github.com/DataDog/datadog-api-client-typescript/pull/5762)
* Add experiment holdouts to the Experiments API [#5757](https://github.com/DataDog/datadog-api-client-typescript/pull/5757)
* Add the LLM Observability data source to monitor formula queries [#5755](https://github.com/DataDog/datadog-api-client-typescript/pull/5755)
* Add Integration Accounts v2 API for OpenAI Codex [#5751](https://github.com/DataDog/datadog-api-client-typescript/pull/5751)
* Add Integration Accounts v2 API for ChatGPT Enterprise [#5749](https://github.com/DataDog/datadog-api-client-typescript/pull/5749)
* Add Integration Accounts v2 API for Nebius Cloud [#5733](https://github.com/DataDog/datadog-api-client-typescript/pull/5733)
* Add endpoint to delete a Product Analytics user profile [#5731](https://github.com/DataDog/datadog-api-client-typescript/pull/5731)
* Document create-only usage quotas [#5723](https://github.com/DataDog/datadog-api-client-typescript/pull/5723)
* Add AI Gateway route permissions and safe editing [#5715](https://github.com/DataDog/datadog-api-client-typescript/pull/5715)
* Add Update Custom Costs file endpoint [#5712](https://github.com/DataDog/datadog-api-client-typescript/pull/5712)
* Add Agent Health issues list and get endpoints [#5709](https://github.com/DataDog/datadog-api-client-typescript/pull/5709)
* Document extra_tags in the AI Guard evaluate response [#5705](https://github.com/DataDog/datadog-api-client-typescript/pull/5705)
* Document anomaly_detection and end_to_end_acknowledgements in Observability Pipelines config [#5699](https://github.com/DataDog/datadog-api-client-typescript/pull/5699)
* Generate pup commands for security findings triage endpoints [#5697](https://github.com/DataDog/datadog-api-client-typescript/pull/5697)
* Add GitHub Action Connection support [#5695](https://github.com/DataDog/datadog-api-client-typescript/pull/5695)
* Publish usage quota lookup and include_descendants access control [#5693](https://github.com/DataDog/datadog-api-client-typescript/pull/5693)
* Add aastra job status and job duration fields to data-jobs monitor queries [#5689](https://github.com/DataDog/datadog-api-client-typescript/pull/5689)
* Point metrics API docs to the bulk list endpoint and fix parameter docs [#5687](https://github.com/DataDog/datadog-api-client-typescript/pull/5687)
* Align status page attributes with API responses [#5677](https://github.com/DataDog/datadog-api-client-typescript/pull/5677)
* Add preview Custom OIDC provider and persona mapping APIs [#5675](https://github.com/DataDog/datadog-api-client-typescript/pull/5675)
* Status Pages - Private pages API spec [#5673](https://github.com/DataDog/datadog-api-client-typescript/pull/5673)
* Publish Managed Archives API documentation [#5671](https://github.com/DataDog/datadog-api-client-typescript/pull/5671)
* Add AWS Secrets Manager support to Action Platform connections [#5669](https://github.com/DataDog/datadog-api-client-typescript/pull/5669)
* Add buffer options to Observability Pipelines datadog_metrics destination [#5665](https://github.com/DataDog/datadog-api-client-typescript/pull/5665)
* Add Bits AI Security Analyst investigations endpoints [#5662](https://github.com/DataDog/datadog-api-client-typescript/pull/5662)
* Add Heatgrid label formatting to dashboard OpenAPI spec [#5652](https://github.com/DataDog/datadog-api-client-typescript/pull/5652)
* Document Gateway provider permissions and saved restricted selections [#5642](https://github.com/DataDog/datadog-api-client-typescript/pull/5642)
* Make the AI Gateway configuration API public in Preview [#5640](https://github.com/DataDog/datadog-api-client-typescript/pull/5640)
* Add metric formula and function variable type for monitors [#5634](https://github.com/DataDog/datadog-api-client-typescript/pull/5634)
* Add preserveLargeIntegers option to keep int64 values exact in the TypeScript client [#5628](https://github.com/DataDog/datadog-api-client-typescript/pull/5628)
* Add rule_options to Monitor Notification Rule [#5626](https://github.com/DataDog/datadog-api-client-typescript/pull/5626)
* Add ai_provider to Custom Costs files [#5624](https://github.com/DataDog/datadog-api-client-typescript/pull/5624)
* Add customizable_content to On-Call Slack routing rule action [#5608](https://github.com/DataDog/datadog-api-client-typescript/pull/5608)
* Add AWS cloud authentication intake mapping endpoints [#5606](https://github.com/DataDog/datadog-api-client-typescript/pull/5606)
* Add resource_type_tag_filters to AWS metrics config [#5604](https://github.com/DataDog/datadog-api-client-typescript/pull/5604)
* Add Feature Flags change history list and CSV export endpoints [#5592](https://github.com/DataDog/datadog-api-client-typescript/pull/5592)
* Clarify monthly usage attribution month restriction [#5590](https://github.com/DataDog/datadog-api-client-typescript/pull/5590)
* Make rule version history endpoints GA [#5584](https://github.com/DataDog/datadog-api-client-typescript/pull/5584)
* Add Slack support to Execution Policy API [#5578](https://github.com/DataDog/datadog-api-client-typescript/pull/5578)
* Add Cloud SIEM rule proposal endpoints as unstable [#5572](https://github.com/DataDog/datadog-api-client-typescript/pull/5572)
* Add monitor notification rules write permission definition [#5566](https://github.com/DataDog/datadog-api-client-typescript/pull/5566)
* Add Custom Topology Map Widget [#5564](https://github.com/DataDog/datadog-api-client-typescript/pull/5564)
* Add visualization_layout to status page attributes [#5562](https://github.com/DataDog/datadog-api-client-typescript/pull/5562)
* Add recovery deadline and deletion slots to data deletion requests [#5558](https://github.com/DataDog/datadog-api-client-typescript/pull/5558)
* Add tag indexing rule exemption update endpoint [#5556](https://github.com/DataDog/datadog-api-client-typescript/pull/5556)
* Add Journey Paths widget definition [#5554](https://github.com/DataDog/datadog-api-client-typescript/pull/5554)
* Add POST /api/v2/on-call/pages/page_id/reroute endpoint [#5545](https://github.com/DataDog/datadog-api-client-typescript/pull/5545)
* Add rss_enabled to status page attributes [#5540](https://github.com/DataDog/datadog-api-client-typescript/pull/5540)
* Add users and role assignments includes to ListIncidentResponders [#5536](https://github.com/DataDog/datadog-api-client-typescript/pull/5536)
* Document tags field on update feature flag endpoint [#5530](https://github.com/DataDog/datadog-api-client-typescript/pull/5530)
* Publish temporary AI-credit grant request APIs in preview [#5528](https://github.com/DataDog/datadog-api-client-typescript/pull/5528)
* Add failure reason to historical job responses [#5526](https://github.com/DataDog/datadog-api-client-typescript/pull/5526)
* Add tag indexing rule exemptions list endpoint [#5524](https://github.com/DataDog/datadog-api-client-typescript/pull/5524)
* Add List, Cancel and Rehydrate Archive Search endpoints to the public API [#5522](https://github.com/DataDog/datadog-api-client-typescript/pull/5522)
* Document AI Guard evaluation API [#5518](https://github.com/DataDog/datadog-api-client-typescript/pull/5518)
* Add create_default_retention_filters to RUM application creation and document its 201 response [#5510](https://github.com/DataDog/datadog-api-client-typescript/pull/5510)
* Document team count in Update a Role API responses [#5502](https://github.com/DataDog/datadog-api-client-typescript/pull/5502)
* Add on-call GET pages endpoints [#5498](https://github.com/DataDog/datadog-api-client-typescript/pull/5498)
* Add ingestion_mode to ADX destination [#5496](https://github.com/DataDog/datadog-api-client-typescript/pull/5496)
* Expose recommended Sensitive Data Scanner suppressions [#5494](https://github.com/DataDog/datadog-api-client-typescript/pull/5494)
* Add samples to the Get error tracking issue endpoint [#5484](https://github.com/DataDog/datadog-api-client-typescript/pull/5484)
* Update team hierarchy members endpoint to preview [#5472](https://github.com/DataDog/datadog-api-client-typescript/pull/5472)
* Add list escalation policies endpoint [#5470](https://github.com/DataDog/datadog-api-client-typescript/pull/5470)
* Add spike protection processor to Observability Pipelines [#5460](https://github.com/DataDog/datadog-api-client-typescript/pull/5460)
* Add collect_service_quotas to AWS metrics config [#5456](https://github.com/DataDog/datadog-api-client-typescript/pull/5456)
* Add missing Teams response fields and pagination metadata [#5444](https://github.com/DataDog/datadog-api-client-typescript/pull/5444)
* publish PATCH saved filter API [#5431](https://github.com/DataDog/datadog-api-client-typescript/pull/5431)
* Add ServiceNow to Teams sync and team connections [#5428](https://github.com/DataDog/datadog-api-client-typescript/pull/5428)
* Add missing Amazon OpenSearch destination fields [#5426](https://github.com/DataDog/datadog-api-client-typescript/pull/5426)
* document agent health host issues endpoint [#5424](https://github.com/DataDog/datadog-api-client-typescript/pull/5424)
* Add executable and identifying_tags to process summary attributes [#5422](https://github.com/DataDog/datadog-api-client-typescript/pull/5422)
* Add Integration Accounts v2 API for Temporal Cloud OpenMetrics [#5420](https://github.com/DataDog/datadog-api-client-typescript/pull/5420)
* Promote usage quota pending limits to public unstable [#5407](https://github.com/DataDog/datadog-api-client-typescript/pull/5407)
* Publish derived metrics API documentation [#5405](https://github.com/DataDog/datadog-api-client-typescript/pull/5405)
* Add Cloud SIEM batch migration endpoints as unstable [#5397](https://github.com/DataDog/datadog-api-client-typescript/pull/5397)
* Scope Scorecards Outcomes Test And Document Pagination [#5393](https://github.com/DataDog/datadog-api-client-typescript/pull/5393)
* Document ListLLMObsPatternsTemplates endpoint [#5391](https://github.com/DataDog/datadog-api-client-typescript/pull/5391)
* Add team hierarchy members endpoint [#5388](https://github.com/DataDog/datadog-api-client-typescript/pull/5388)
* Add impact fields to tag indexing rule exemptions [#5386](https://github.com/DataDog/datadog-api-client-typescript/pull/5386)
* publish GetSavedFilter [#5384](https://github.com/DataDog/datadog-api-client-typescript/pull/5384)
* Add experiment protocol lifecycle operations [#5374](https://github.com/DataDog/datadog-api-client-typescript/pull/5374)
* Allow network device flows in dashboard formula queries [#5372](https://github.com/DataDog/datadog-api-client-typescript/pull/5372)
* Add Feature Flag list filters and pagination details [#5370](https://github.com/DataDog/datadog-api-client-typescript/pull/5370)
* Add generated metric aggregation option to Observability Pipelines [#5359](https://github.com/DataDog/datadog-api-client-typescript/pull/5359)
* Document debug ID lookup for JavaScript source maps [#5357](https://github.com/DataDog/datadog-api-client-typescript/pull/5357)
* Clarify JavaScript source map listing and pagination [#5352](https://github.com/DataDog/datadog-api-client-typescript/pull/5352)
* Document public Deployment Gate and rule evaluation endpoints [#5350](https://github.com/DataDog/datadog-api-client-typescript/pull/5350)
* Add azure_data_explorer destination to Observability Pipelines spec [#5346](https://github.com/DataDog/datadog-api-client-typescript/pull/5346)
* Add Heatgrid dashboard widget support [#5344](https://github.com/DataDog/datadog-api-client-typescript/pull/5344)
* Mark Bits Investigation endpoints as stable [#5342](https://github.com/DataDog/datadog-api-client-typescript/pull/5342)
* Add endpoint to override the severity of security findings [#5336](https://github.com/DataDog/datadog-api-client-typescript/pull/5336)
* Add reroute_to_team action to On-Call team routing rules [#5334](https://github.com/DataDog/datadog-api-client-typescript/pull/5334)
* Include the matched shard in the SPA v2 response [#5333](https://github.com/DataDog/datadog-api-client-typescript/pull/5333)
* Add SQL rule fields to security monitoring rule queries [#5328](https://github.com/DataDog/datadog-api-client-typescript/pull/5328)
* Add aggregate event-time configuration to Observability Pipelines [#5320](https://github.com/DataDog/datadog-api-client-typescript/pull/5320)
* Publish Cloud Cost Management cloud account listing [#5318](https://github.com/DataDog/datadog-api-client-typescript/pull/5318)
* Add AI Impact user activity endpoint [#5316](https://github.com/DataDog/datadog-api-client-typescript/pull/5316)
* Add on-call endpoints for overrides to the spec [#5315](https://github.com/DataDog/datadog-api-client-typescript/pull/5315)
* Add Org Groups endpoints to add and remove org group memberships [#5311](https://github.com/DataDog/datadog-api-client-typescript/pull/5311)
* Rename Patch a deployment event to Mark a deployment as failed by ID [#5297](https://github.com/DataDog/datadog-api-client-typescript/pull/5297)
* Promote Mark a deployment as failed by version endpoint to GA [#5296](https://github.com/DataDog/datadog-api-client-typescript/pull/5296)
* Document Supply Chain Firewall reports API [#5293](https://github.com/DataDog/datadog-api-client-typescript/pull/5293)
* Add compatibleVersion to security monitoring rule responses [#5288](https://github.com/DataDog/datadog-api-client-typescript/pull/5288)
* Add CI job logs intake API [#5285](https://github.com/DataDog/datadog-api-client-typescript/pull/5285)
* Add Archive Search endpoints to the public API [#5281](https://github.com/DataDog/datadog-api-client-typescript/pull/5281)
* Add SPA recommendations v2 endpoint [#5279](https://github.com/DataDog/datadog-api-client-typescript/pull/5279)
* Add dashboard experience type to API responses [#5277](https://github.com/DataDog/datadog-api-client-typescript/pull/5277)
* Extend Cloud Auth Config endpoints to support new GitHub provider [#5275](https://github.com/DataDog/datadog-api-client-typescript/pull/5275)
* Add case_stream to dashboard list stream sources [#5264](https://github.com/DataDog/datadog-api-client-typescript/pull/5264)
* Add metrics enrichment table processor to Observability Pipelines [#5262](https://github.com/DataDog/datadog-api-client-typescript/pull/5262)
* Add bits_ai_auto_investigate to synthetics test options [#5256](https://github.com/DataDog/datadog-api-client-typescript/pull/5256)
* Document `source` field in DataDeletionResponseItemAttributes [#5254](https://github.com/DataDog/datadog-api-client-typescript/pull/5254)
* Document Flink as a Confluent Cloud resource type [#5246](https://github.com/DataDog/datadog-api-client-typescript/pull/5246)
* Document recently updated entities endpoint and entity_type parameter [#5244](https://github.com/DataDog/datadog-api-client-typescript/pull/5244)
* Publish stable Experiments v2 APIs [#5238](https://github.com/DataDog/datadog-api-client-typescript/pull/5238)
* Document leak information on personal and service access tokens [#5231](https://github.com/DataDog/datadog-api-client-typescript/pull/5231)
* Increase Reference Tables Upsert/DeleteRows payload limit to 1 MiB [#5212](https://github.com/DataDog/datadog-api-client-typescript/pull/5212)
* add recipient_email and servicenow to team notification rule [#5207](https://github.com/DataDog/datadog-api-client-typescript/pull/5207)
* Document the meta object returned by Reference Tables Get rows by id [#5173](https://github.com/DataDog/datadog-api-client-typescript/pull/5173)
* Add support for general investigations to Bits Investigations trigger API [#5158](https://github.com/DataDog/datadog-api-client-typescript/pull/5158)
* Document managed prompt message placeholders [#5105](https://github.com/DataDog/datadog-api-client-typescript/pull/5105)

### Changed
* Make RUM Teams Ownership endpoints stable and opt into pup [#6016](https://github.com/DataDog/datadog-api-client-typescript/pull/6016)
* Clarify that Fleet Automation deployment file_path is relative to the Agent config directory [#5995](https://github.com/DataDog/datadog-api-client-typescript/pull/5995)
* Document missing AI Gateway control plane fields [#5992](https://github.com/DataDog/datadog-api-client-typescript/pull/5992)
* Document all-environment deployment gate API contract [#5975](https://github.com/DataDog/datadog-api-client-typescript/pull/5975)
* Improve Synthetics Code Execution discovery and search documentation  [#5949](https://github.com/DataDog/datadog-api-client-typescript/pull/5949)
* Declare historical metrics config write scope and release historical metrics endpoints [#5926](https://github.com/DataDog/datadog-api-client-typescript/pull/5926)
* Document external annotation attribution [#5840](https://github.com/DataDog/datadog-api-client-typescript/pull/5840)
* Document classified tier rules for AI Gateway routing rules [#5801](https://github.com/DataDog/datadog-api-client-typescript/pull/5801)
* Expose monthly resource usage in the public API [#5759](https://github.com/DataDog/datadog-api-client-typescript/pull/5759)
* Document estimate error responses and tag configuration 404 messages [#5744](https://github.com/DataDog/datadog-api-client-typescript/pull/5744)
* Document the metric name filter length limit on the list metrics endpoint [#5727](https://github.com/DataDog/datadog-api-client-typescript/pull/5727)
* Document tag indexing rule limits [#5691](https://github.com/DataDog/datadog-api-client-typescript/pull/5691)
* Document environment privacy settings and update behavior [#5679](https://github.com/DataDog/datadog-api-client-typescript/pull/5679)
* Remove preview notes from tag indexing rules endpoints [#5618](https://github.com/DataDog/datadog-api-client-typescript/pull/5618)
* Document empty meta in Sensitive Data Scanner responses [#5577](https://github.com/DataDog/datadog-api-client-typescript/pull/5577)
* Move CSM Ownership endpoints to /api/v2/security/ownership [#5574](https://github.com/DataDog/datadog-api-client-typescript/pull/5574)
* Rename Case Management notebook models [#5534](https://github.com/DataDog/datadog-api-client-typescript/pull/5534)
* Default logs archive compression to ZSTD [#5490](https://github.com/DataDog/datadog-api-client-typescript/pull/5490)
* Correct parameter limits and metric types for Get a list of metrics [#5474](https://github.com/DataDog/datadog-api-client-typescript/pull/5474)
* Add traces pipeline type to Observability Pipelines [#5446](https://github.com/DataDog/datadog-api-client-typescript/pull/5446)
* Rename DORA Metrics API section to Delivery Performance [#5361](https://github.com/DataDog/datadog-api-client-typescript/pull/5361)
* Document AI Impact user activity endpoint under DORA Metrics [#5340](https://github.com/DataDog/datadog-api-client-typescript/pull/5340)
* Document dashboard quality scores in usage APIs [#5313](https://github.com/DataDog/datadog-api-client-typescript/pull/5313)
* Update signalsDetected description to reflect risk-contributing signals [#5146](https://github.com/DataDog/datadog-api-client-typescript/pull/5146)

### Deprecated
* Deprecate legacy Workload Protection agent rule read endpoints [#5985](https://github.com/DataDog/datadog-api-client-typescript/pull/5985)
* Deprecate np_rule_id on work item views [#5874](https://github.com/DataDog/datadog-api-client-typescript/pull/5874)
* Deprecate v1 key management endpoints [#5848](https://github.com/DataDog/datadog-api-client-typescript/pull/5848)
* Deprecate `service` in data-streams Topology Map widgets [#5785](https://github.com/DataDog/datadog-api-client-typescript/pull/5785)
* Move metric bulk-tags endpoints sunset date to 2026-11-01 [#5586](https://github.com/DataDog/datadog-api-client-typescript/pull/5586)
* Deprecate V1 Post an event and drop the V2 category caveat [#5482](https://github.com/DataDog/datadog-api-client-typescript/pull/5482)
* Add deprecation notice for estimated usage types in Usage Metering API endpoints [#5452](https://github.com/DataDog/datadog-api-client-typescript/pull/5452)
* Deprecate Salesforce Incidents API endpoints [#5324](https://github.com/DataDog/datadog-api-client-typescript/pull/5324)

### Removed
* Remove key and description from Feature Flags environment responses [#5858](https://github.com/DataDog/datadog-api-client-typescript/pull/5858)
* Make legacy Workload Protection agent rule write operations private [#5773](https://github.com/DataDog/datadog-api-client-typescript/pull/5773)
* Remove deprecated control_id from GovernanceControlDetectionAttributes [#5725](https://github.com/DataDog/datadog-api-client-typescript/pull/5725)
* Make legacy Workload Protection policy download private [#5683](https://github.com/DataDog/datadog-api-client-typescript/pull/5683)
* Remove deprecated metric bulk-tags endpoints from public docs and SDKs [#5602](https://github.com/DataDog/datadog-api-client-typescript/pull/5602)
* Convert the legacy SPA endpoints to private operations [#5411](https://github.com/DataDog/datadog-api-client-typescript/pull/5411)
* Mark Network Health Insights API as private [#5322](https://github.com/DataDog/datadog-api-client-typescript/pull/5322)
* Retire the RUM aggregated signals and problems endpoint [#5248](https://github.com/DataDog/datadog-api-client-typescript/pull/5248)
* Remove Salesforce Incidents API spec, tests, and private endpoints [#5127](https://github.com/DataDog/datadog-api-client-typescript/pull/5127)

## 1.64.0/2026-09-24

### Added
* Add bearer auth to endpoints that support api app key auth [#5192](https://github.com/DataDog/datadog-api-client-typescript/pull/5192)
* Document Deployment Gate evaluation APIs [#5190](https://github.com/DataDog/datadog-api-client-typescript/pull/5190)
* Update GCP V2 API spec to support is_org_folder_resource_collection_enabled  [#5177](https://github.com/DataDog/datadog-api-client-typescript/pull/5177)
* allow billing read for ListQuotas GET endpoint [#5160](https://github.com/DataDog/datadog-api-client-typescript/pull/5160)
* Document run_as attribute and with_run_as param for downtime v2 API [#5148](https://github.com/DataDog/datadog-api-client-typescript/pull/5148)
* Add draft monitor permissions definition [#5136](https://github.com/DataDog/datadog-api-client-typescript/pull/5136)
* Add sensitivePrivileges field to Workflow Automation spec [#5134](https://github.com/DataDog/datadog-api-client-typescript/pull/5134)
* Document NDM device tag sources [#5119](https://github.com/DataDog/datadog-api-client-typescript/pull/5119)
* Document GetBudget response metadata [#5113](https://github.com/DataDog/datadog-api-client-typescript/pull/5113)
* LLMObs Document version-pinned prompt composition [#5102](https://github.com/DataDog/datadog-api-client-typescript/pull/5102)
* Add versioned prompt configuration [#5101](https://github.com/DataDog/datadog-api-client-typescript/pull/5101)
* Document OAuth v2 OIDC discovery endpoint [#5099](https://github.com/DataDog/datadog-api-client-typescript/pull/5099)
* Add prometheus remote write source and sink to obs-pipelines public api spec [#5091](https://github.com/DataDog/datadog-api-client-typescript/pull/5091)
* Allow up to three timeseries anomaly investigation results [#5089](https://github.com/DataDog/datadog-api-client-typescript/pull/5089)
* Security findings default and regular inbox rules API spec [#5085](https://github.com/DataDog/datadog-api-client-typescript/pull/5085)
* Add Integration Accounts v2 API for Snowflake [#5083](https://github.com/DataDog/datadog-api-client-typescript/pull/5083)
* Add downtime duration policy to Monitor Config Policy API spec [#5079](https://github.com/DataDog/datadog-api-client-typescript/pull/5079)
* Add overflow and metrics destinations, deprecate generate_datadog_metrics, add custom auth for http_client [#5077](https://github.com/DataDog/datadog-api-client-typescript/pull/5077)
* promote GET `/api/v2/on-call/schedules` to a public ListOnCallSchedules operation [#5075](https://github.com/DataDog/datadog-api-client-typescript/pull/5075)
* Add documentation for name filter query parameter in ListStatusPages [#5073](https://github.com/DataDog/datadog-api-client-typescript/pull/5073)
* Add embedded app widgets to the Dashboard API [#5065](https://github.com/DataDog/datadog-api-client-typescript/pull/5065)
* Support frontend annotation display blocks [#5063](https://github.com/DataDog/datadog-api-client-typescript/pull/5063)
* Accept the linear ticket creation target in security pipelines automation [#5061](https://github.com/DataDog/datadog-api-client-typescript/pull/5061)
* Add timeseries anomaly investigations API [#5045](https://github.com/DataDog/datadog-api-client-typescript/pull/5045)
* Add monitor IDs to deployment rules [#5040](https://github.com/DataDog/datadog-api-client-typescript/pull/5040)
* Change usage quotas public APIs to only required billing_edit [#5038](https://github.com/DataDog/datadog-api-client-typescript/pull/5038)
* Add `sensitive_data` and `serverless_function_code_vulnerability` to security finding notification API spec [#5036](https://github.com/DataDog/datadog-api-client-typescript/pull/5036)
* Add Integration Accounts v2 API for Databricks [#5028](https://github.com/DataDog/datadog-api-client-typescript/pull/5028)
* Add source to target and model configuration options to data quality monitors [#5022](https://github.com/DataDog/datadog-api-client-typescript/pull/5022)
* Publish product catalog SKUs and pricing API in preview [#5020](https://github.com/DataDog/datadog-api-client-typescript/pull/5020)
* Add unit cost ROI endpoints to Cloud Cost Management [#5018](https://github.com/DataDog/datadog-api-client-typescript/pull/5018)
* Update Observability Pipelines Splunk TCP source in OpenAPI spec [#5016](https://github.com/DataDog/datadog-api-client-typescript/pull/5016)
* Add annotated interaction details endpoint [#5004](https://github.com/DataDog/datadog-api-client-typescript/pull/5004)
* [DEM-68] - Publish DEM Journey APIs [#5000](https://github.com/DataDog/datadog-api-client-typescript/pull/5000)
* Add canceled_description to maintenance response attributes [#4996](https://github.com/DataDog/datadog-api-client-typescript/pull/4996)
* Add Feature Flag creation options [#4984](https://github.com/DataDog/datadog-api-client-typescript/pull/4984)
* Add workflow run as configuration [#4952](https://github.com/DataDog/datadog-api-client-typescript/pull/4952)
* Document NDM device tag sources [#4918](https://github.com/DataDog/datadog-api-client-typescript/pull/4918)
* Promote Code Coverage v2 endpoints to stable [#4861](https://github.com/DataDog/datadog-api-client-typescript/pull/4861)
* Document include_scopes query param on GET /api/v2/permissions [#4786](https://github.com/DataDog/datadog-api-client-typescript/pull/4786)

### Removed
* Remove deprecated queried_tags_window_seconds and related_asset_tags fields [#5183](https://github.com/DataDog/datadog-api-client-typescript/pull/5183)
* Deprecate POST incidents /cases/page endpoint [#5162](https://github.com/DataDog/datadog-api-client-typescript/pull/5162)
* Remove actor_handle and actor_type from the CSM ownership feedback request [#5030](https://github.com/DataDog/datadog-api-client-typescript/pull/5030)

### Fixed
* Fix static analysis OpenAPI drift [#5181](https://github.com/DataDog/datadog-api-client-typescript/pull/5181)
* Allow SDS configuration metadata extensions [#5175](https://github.com/DataDog/datadog-api-client-typescript/pull/5175)
* Fix cost recommendations JSON API request schema [#5150](https://github.com/DataDog/datadog-api-client-typescript/pull/5150)
* Add Private Action Runner flag to API key schemas [#5144](https://github.com/DataDog/datadog-api-client-typescript/pull/5144)
* Document monitor scope for investigations [#5093](https://github.com/DataDog/datadog-api-client-typescript/pull/5093)
* Fix static-analysis-api spec drift [#5069](https://github.com/DataDog/datadog-api-client-typescript/pull/5069)

### Changed
* Normalize Twilio and Elastic Cloud integration account specs [#5130](https://github.com/DataDog/datadog-api-client-typescript/pull/5130)
* Use JSONAPI error schema for cost tag endpoints [#5123](https://github.com/DataDog/datadog-api-client-typescript/pull/5123)
* Fix GetBudget costs_unit.id type to integer [#5117](https://github.com/DataDog/datadog-api-client-typescript/pull/5117)
* Add role policy type to org group policies [#5024](https://github.com/DataDog/datadog-api-client-typescript/pull/5024)

### Deprecated
* Deprecate OCI config listing endpoint [#4986](https://github.com/DataDog/datadog-api-client-typescript/pull/4986)

## 1.63.0/2026-09-02

### Added
* Add opentelemetry metrics destination to observability pipelines public api spec [#4968](https://github.com/DataDog/datadog-api-client-typescript/pull/4968)
* Add incident and Slack reaction triggers to Workflow Automation [#4966](https://github.com/DataDog/datadog-api-client-typescript/pull/4966)
* Publish unstable STIX ingestion API [#4963](https://github.com/DataDog/datadog-api-client-typescript/pull/4963)
* Add is_iac support to send X-Datadog-Managed-By header [#4946](https://github.com/DataDog/datadog-api-client-typescript/pull/4946)
* Add warmup, fail_on_no_groups_found, and fail_on_no_data to Deployment Gates monitor rule options [#4944](https://github.com/DataDog/datadog-api-client-typescript/pull/4944)
* Add server.response.body.raw WAF address [#4920](https://github.com/DataDog/datadog-api-client-typescript/pull/4920)
* Fix estimate endpoint query params to match live schema [#4910](https://github.com/DataDog/datadog-api-client-typescript/pull/4910)
* Add zstd/compression to archive destinations [#4906](https://github.com/DataDog/datadog-api-client-typescript/pull/4906)
* Sync LLM Obs annotation access docs [#4896](https://github.com/DataDog/datadog-api-client-typescript/pull/4896)
* RUM - Make exclusion filter operations public [#4892](https://github.com/DataDog/datadog-api-client-typescript/pull/4892)
* Add OpenAPI docs for usage quotas admin [#4890](https://github.com/DataDog/datadog-api-client-typescript/pull/4890)
* Add bundle_config to Monitor Notification Rule [#4882](https://github.com/DataDog/datadog-api-client-typescript/pull/4882)
* API spec for severity modifiers automation pipelines [#4871](https://github.com/DataDog/datadog-api-client-typescript/pull/4871)
* Document RUM retention quota config API [#4868](https://github.com/DataDog/datadog-api-client-typescript/pull/4868)
* Add Integration Accounts v2 API for Twilio and Elastic Cloud [#4860](https://github.com/DataDog/datadog-api-client-typescript/pull/4860)
* Add endpoint_target field to Splunk HEC destination [#4857](https://github.com/DataDog/datadog-api-client-typescript/pull/4857)
* Add public Execution Policies endpoints [#4847](https://github.com/DataDog/datadog-api-client-typescript/pull/4847)
* Add OpenAPI spec for RUM Teams Ownership public API [#4838](https://github.com/DataDog/datadog-api-client-typescript/pull/4838)
* Add tags to Action Connection API spec [#4835](https://github.com/DataDog/datadog-api-client-typescript/pull/4835)
* Add Work Management note to Case Management API tag description [#4831](https://github.com/DataDog/datadog-api-client-typescript/pull/4831)
* Add OAuth support for v2 Logs queries [#4829](https://github.com/DataDog/datadog-api-client-typescript/pull/4829)
* Declare OAuth support for Events Search [#4825](https://github.com/DataDog/datadog-api-client-typescript/pull/4825)
* Add is_deleted query parameter to ListSLOs [#4763](https://github.com/DataDog/datadog-api-client-typescript/pull/4763)

### Changed
* Promote usage quotas admin endpoints to public unstable [#4956](https://github.com/DataDog/datadog-api-client-typescript/pull/4956)
* AI Gateway - Fully type private beta control plane API [#4936](https://github.com/DataDog/datadog-api-client-typescript/pull/4936)
* Fix SCA OpenAPI drift [#4928](https://github.com/DataDog/datadog-api-client-typescript/pull/4928)
* Mark Data Deletion API as GA and update documentation [#4902](https://github.com/DataDog/datadog-api-client-typescript/pull/4902)
* Update CODEOWNERS to IDP pack [#4866](https://github.com/DataDog/datadog-api-client-typescript/pull/4866)
* Remove status_pages_settings_write as an accepted permission from Status Pages publishing APIs [#4851](https://github.com/DataDog/datadog-api-client-typescript/pull/4851)
* Rename Tag Policies to Tag Rules and move to /api/v2/governance/tag_rules [#4797](https://github.com/DataDog/datadog-api-client-typescript/pull/4797)

### Fixed
* Fix CreateTeamConnections example missing required type fields [#4934](https://github.com/DataDog/datadog-api-client-typescript/pull/4934)
* Fix ARM API security spec drift [#4916](https://github.com/DataDog/datadog-api-client-typescript/pull/4916)

### Removed
* Rename spec to RUM Retention Quotas and remove unsupported mode [#4908](https://github.com/DataDog/datadog-api-client-typescript/pull/4908)
* Make LLM Observability data deletion endpoint private [#4845](https://github.com/DataDog/datadog-api-client-typescript/pull/4845)

### Deprecated
* Mark unused AWS logs v1 endpoints as deprecated [#4502](https://github.com/DataDog/datadog-api-client-typescript/pull/4502)

## 1.62.0/2026-08-12

### Changed
* 200 col lim explicit in api docs [#4823](https://github.com/DataDog/datadog-api-client-typescript/pull/4823)
* Add GET/PATCH /api/v2/ci/github/accounts to CI Visibility spec [#4801](https://github.com/DataDog/datadog-api-client-typescript/pull/4801)
* Mark supported_values as nullable and remove unused detection_frequency in Governance Console API [#4794](https://github.com/DataDog/datadog-api-client-typescript/pull/4794)

### Added
* Add llm-observability alert monitor type [#4821](https://github.com/DataDog/datadog-api-client-typescript/pull/4821)
* Add allowed_resources to Deployment Gates FDD rule options [#4819](https://github.com/DataDog/datadog-api-client-typescript/pull/4819)
* Document meta.idempotency_key in CreateDegradation and UpdateDegradation [#4806](https://github.com/DataDog/datadog-api-client-typescript/pull/4806)
*  Add spec for maintenance update edit endpoint [#4788](https://github.com/DataDog/datadog-api-client-typescript/pull/4788)
* Document PATCH /api/v2/dora/deployments [#4778](https://github.com/DataDog/datadog-api-client-typescript/pull/4778)

### Removed
* Update Status Pages UpdateStatusPage documentation to reflect enabled attribute deprecation [#4815](https://github.com/DataDog/datadog-api-client-typescript/pull/4815)
* Make RUM rate limit config API private pending rename [#4802](https://github.com/DataDog/datadog-api-client-typescript/pull/4802)

### Fixed
* Remove redundant otel fields from Fleet Automation v2 agent detail endpoint [#4799](https://github.com/DataDog/datadog-api-client-typescript/pull/4799)

## 1.61.0/2026-08-05

### Fixed
* Fleet Automation v2 remove deprecated or redundant agent detail fields [#4773](https://github.com/DataDog/datadog-api-client-typescript/pull/4773)
* Uppercase automation rule trigger and action type enum values [#4757](https://github.com/DataDog/datadog-api-client-typescript/pull/4757)
* Fix broken JSON API shape for security monitoring rules bulk delete [#4707](https://github.com/DataDog/datadog-api-client-typescript/pull/4707)
* Document CNM API authorization requirements [#4702](https://github.com/DataDog/datadog-api-client-typescript/pull/4702)
* Fix incident user-defined role policy not required on create [#4675](https://github.com/DataDog/datadog-api-client-typescript/pull/4675)
* Document 409 and 412 error codes for UpsertRows/DeleteRows [#4641](https://github.com/DataDog/datadog-api-client-typescript/pull/4641)
* Add `template_variables` to Notebooks v1 API spec [#4585](https://github.com/DataDog/datadog-api-client-typescript/pull/4585)

### Added
* data quality monitor sensitivity definition [#4761](https://github.com/DataDog/datadog-api-client-typescript/pull/4761)
* Add SSE-KMS encryption fields to ObservabilityPipelineAmazonS3Destination for datadog_archives [#4739](https://github.com/DataDog/datadog-api-client-typescript/pull/4739)
* Adds documentation for historical metrics endpoints [#4735](https://github.com/DataDog/datadog-api-client-typescript/pull/4735)
* Add impact_score and impact_level to Flaky Test Management API spec [#4717](https://github.com/DataDog/datadog-api-client-typescript/pull/4717)
* Add list custom LLM Obs evaluator configs endpoint [#4713](https://github.com/DataDog/datadog-api-client-typescript/pull/4713)
* Add notice templates to the Status Pages API spec [#4700](https://github.com/DataDog/datadog-api-client-typescript/pull/4700)
* Promote RUM Operations endpoints from private to public [#4698](https://github.com/DataDog/datadog-api-client-typescript/pull/4698)
* Add workflow schedule overlap behavior [#4689](https://github.com/DataDog/datadog-api-client-typescript/pull/4689)
* Add `key-value` type in Logs Array processor [#4688](https://github.com/DataDog/datadog-api-client-typescript/pull/4688)
* Add TLS support and server_name SNI option to Observability Pipelines client components [#4685](https://github.com/DataDog/datadog-api-client-typescript/pull/4685)
* Expand incidents postmortem-templates spec to full CRUD contract [#4679](https://github.com/DataDog/datadog-api-client-typescript/pull/4679)
* Remove unstable tags from Case Management APIs [#4677](https://github.com/DataDog/datadog-api-client-typescript/pull/4677)
* Add CSM Ownership settings endpoints [#4671](https://github.com/DataDog/datadog-api-client-typescript/pull/4671)
* Add DD_ENV filter to Feature Flags environments API [#4669](https://github.com/DataDog/datadog-api-client-typescript/pull/4669)
* Add feature-flag type to restriction policies [#4657](https://github.com/DataDog/datadog-api-client-typescript/pull/4657)
* Add Exclude-mode tag usage fields to tag indexing rules [#4656](https://github.com/DataDog/datadog-api-client-typescript/pull/4656)
* Add public API spec for LLM Observability prompt registry CRUD endpoints [#4653](https://github.com/DataDog/datadog-api-client-typescript/pull/4653)
* Add public DDSQL tabular query endpoints [#4651](https://github.com/DataDog/datadog-api-client-typescript/pull/4651)
* Add function and cloud_function fields to Azure and GCP scan options [#4647](https://github.com/DataDog/datadog-api-client-typescript/pull/4647)
* Add WAF custom rule file addresses [#4645](https://github.com/DataDog/datadog-api-client-typescript/pull/4645)
* Make incident user-defined-roles API public but keep it unstable [#4639](https://github.com/DataDog/datadog-api-client-typescript/pull/4639)
* Add OpenAPI spec for GET /api/v2/org_group_policy_suggestions [#4637](https://github.com/DataDog/datadog-api-client-typescript/pull/4637)
* Add cloud-agnostic account filters endpoints to Cloud Cost Management [#4635](https://github.com/DataDog/datadog-api-client-typescript/pull/4635)
* Add GET endpoint for custom forecast [#4627](https://github.com/DataDog/datadog-api-client-typescript/pull/4627)
* Add OpenAPI specs for ListDatasetReportSchedules and PrintReport [#4623](https://github.com/DataDog/datadog-api-client-typescript/pull/4623)
* Add editable field to critical assets attributes [#4621](https://github.com/DataDog/datadog-api-client-typescript/pull/4621)
* Add GET /api/v2/on-call/schedules/schedule_id/responders spec [#4618](https://github.com/DataDog/datadog-api-client-typescript/pull/4618)
* Add OpenAPI spec for hostmap widgwet DDSQL request shape, deprecate legacy metric shape [#4602](https://github.com/DataDog/datadog-api-client-typescript/pull/4602)
* Document secmon-public-api Entra ID integration endpoints [#4598](https://github.com/DataDog/datadog-api-client-typescript/pull/4598)
* Add AWS integration metric name filters and preview endpoints [#4593](https://github.com/DataDog/datadog-api-client-typescript/pull/4593)
* Add public unstable spec for Security Findings Linear endpoints [#4583](https://github.com/DataDog/datadog-api-client-typescript/pull/4583)
* Add workload activity rule type to notification rules [#4580](https://github.com/DataDog/datadog-api-client-typescript/pull/4580)
* Add configuration attribute to incident type schema [#4578](https://github.com/DataDog/datadog-api-client-typescript/pull/4578)
* Add OpenAPI spec for POST /api/v2/snapshot [#4576](https://github.com/DataDog/datadog-api-client-typescript/pull/4576)
* Add SSE-KMS encryption fields to ObservabilityPipelineAmazonS3GenericDestination [#4574](https://github.com/DataDog/datadog-api-client-typescript/pull/4574)
* Add included rows to batchrowsquery and pagination meta to listrows for reference tables responses [#4568](https://github.com/DataDog/datadog-api-client-typescript/pull/4568)
* security-monitoring - add description field to critical assets API spec [#4566](https://github.com/DataDog/datadog-api-client-typescript/pull/4566)
* Mark ServiceNow triage endpoints as stable [#4562](https://github.com/DataDog/datadog-api-client-typescript/pull/4562)
* Add OpenAPI spec `version` attribute for Logs Transactions V2 Preview [#4558](https://github.com/DataDog/datadog-api-client-typescript/pull/4558)
* Page related updates to synthetics  [#4557](https://github.com/DataDog/datadog-api-client-typescript/pull/4557)
* Add Obs Pipeline Grok processor updates to OpenAPI Spec [#4552](https://github.com/DataDog/datadog-api-client-typescript/pull/4552)
* Add UK1 [#4528](https://github.com/DataDog/datadog-api-client-typescript/pull/4528)
* Add OpenAPI spec for identity providers and Authorized client apis [#4456](https://github.com/DataDog/datadog-api-client-typescript/pull/4456)
* Add DashboardDefaultTimeframe schema and default_timeframe to Dashboard [#4376](https://github.com/DataDog/datadog-api-client-typescript/pull/4376)
* Add OpenAPI spec for api v2 rum config [#4374](https://github.com/DataDog/datadog-api-client-typescript/pull/4374)
* Add OpenAPI specifications for incidents-rapid-api endpoints [#4323](https://github.com/DataDog/datadog-api-client-typescript/pull/4323)

### Changed
* Fleet Automation promote ready v2 endpoints to public [#4747](https://github.com/DataDog/datadog-api-client-typescript/pull/4747)
* Migrate tag-policies routes to snake_case [#4715](https://github.com/DataDog/datadog-api-client-typescript/pull/4715)
* Deprecate report-related endpoints from SLO documentation [#4709](https://github.com/DataDog/datadog-api-client-typescript/pull/4709)
* Update documentation according to new content pack states endpoint response shape [#4673](https://github.com/DataDog/datadog-api-client-typescript/pull/4673)
* Mark Linear security findings endpoints as stable [#4661](https://github.com/DataDog/datadog-api-client-typescript/pull/4661)
* Mark custom forecast endpoints as generally available [#4659](https://github.com/DataDog/datadog-api-client-typescript/pull/4659)
* Change TopologyMapWidgetDefinition to oneOf with TopologyMapServiceMapDefinitionServiceMap [#4604](https://github.com/DataDog/datadog-api-client-typescript/pull/4604)
* Update ListAssetsSBOMs spec - require asset_type on first page, add ServerlessFunction asset type [#4589](https://github.com/DataDog/datadog-api-client-typescript/pull/4589)
* Fix DORA deployment and incident read responses to use date-time timestamps [#4588](https://github.com/DataDog/datadog-api-client-typescript/pull/4588)
* Allow using access key to specify AWS s3 integration in create / update logs archives [#4469](https://github.com/DataDog/datadog-api-client-typescript/pull/4469)
* Add saved filters endpoints to the Feature Flags API [#4431](https://github.com/DataDog/datadog-api-client-typescript/pull/4431)

### Removed
* Remove prerequisite, table_id, and attached_to fields from incident user-defined field API [#4596](https://github.com/DataDog/datadog-api-client-typescript/pull/4596)

## 1.60.0/2026-06-30

### Added
* Add the uk1 data center. [#4554](https://github.com/DataDog/datadog-api-client-typescript/pull/4554)
* [obs-pipelines] Add TLS support to cloud_prem destination [#4542](https://github.com/DataDog/datadog-api-client-typescript/pull/4542)
* Add OpenAPI spec for k9-integration-api security findings and vulnerabilities [#4536](https://github.com/DataDog/datadog-api-client-typescript/pull/4536)
* Document metrics volume includes [#4532](https://github.com/DataDog/datadog-api-client-typescript/pull/4532)
* Add buffer configuration to ClickHouse destination [#4530](https://github.com/DataDog/datadog-api-client-typescript/pull/4530)
* Add public API endpoints for feature flag variant create, update, and delete [#4526](https://github.com/DataDog/datadog-api-client-typescript/pull/4526)
* Add public v2 OpenAPI operations for governance controls [#4522](https://github.com/DataDog/datadog-api-client-typescript/pull/4522)
* Add ObservabilityPipelineClickhouseDestination to OpenAPI spec [#4520](https://github.com/DataDog/datadog-api-client-typescript/pull/4520)
* Add ObservabilityPipelineWebsocketSource to schema [#4516](https://github.com/DataDog/datadog-api-client-typescript/pull/4516)
* Add security_filters and rules resource types to terraform export endpoints [#4512](https://github.com/DataDog/datadog-api-client-typescript/pull/4512)
* Add OpenAPI for Cloud Cost Management custom forecast endpoints [#4510](https://github.com/DataDog/datadog-api-client-typescript/pull/4510)
* Add Edit and Delete Notice Update and Slack icon support in API spec [#4500](https://github.com/DataDog/datadog-api-client-typescript/pull/4500)
* Add OpenAPI spec for RUM Remote Config endpoints [#4494](https://github.com/DataDog/datadog-api-client-typescript/pull/4494)
* Add OpenAPI spec for code-coverage PR summary and files endpoints [#4492](https://github.com/DataDog/datadog-api-client-typescript/pull/4492)
* feat(test-optimization): update service settings API with override and inherit fields [#4490](https://github.com/DataDog/datadog-api-client-typescript/pull/4490)
* Add public API for security findings automation rules [#4486](https://github.com/DataDog/datadog-api-client-typescript/pull/4486)
* Add OpenAPI spec for governance insights [#4476](https://github.com/DataDog/datadog-api-client-typescript/pull/4476)
* Add OpenAPI specs for reporting schedule endpoints [#4465](https://github.com/DataDog/datadog-api-client-typescript/pull/4465)
* Add LogsArrayMapProcessor to OpenAPI v1 spec [#4414](https://github.com/DataDog/datadog-api-client-typescript/pull/4414)
* Update GetBudget API spec with cost query parameters and custom forecast fields [#4412](https://github.com/DataDog/datadog-api-client-typescript/pull/4412)

### Changed
* Update worked_by param to accept handle instead of UUID [#4551](https://github.com/DataDog/datadog-api-client-typescript/pull/4551)
* Add support for running CI jobs [#4524](https://github.com/DataDog/datadog-api-client-typescript/pull/4524)
* Mark tag indexing rule endpoints as Preview in API spec [#4488](https://github.com/DataDog/datadog-api-client-typescript/pull/4488)

### Deprecated
* Remove Compliance Findings rule-based view endpoint from OpenAPI v2 [#4544](https://github.com/DataDog/datadog-api-client-typescript/pull/4544)

### Fixed
* Fix test by adding on_missing_data options to the req payload [#4540](https://github.com/DataDog/datadog-api-client-typescript/pull/4540)

## 1.59.0/2026-06-17

### Added
* Add captureNetworkPayloads for Synthetics Browser tests [#4484](https://github.com/DataDog/datadog-api-client-typescript/pull/4484)
* Set x-keep-typed-in-additional-properties on UsageSummary schemas [#4482](https://github.com/DataDog/datadog-api-client-typescript/pull/4482)
* add OpenAPI spec for Tag Policies API [#4474](https://github.com/DataDog/datadog-api-client-typescript/pull/4474)
* Mark ServiceNow triage endpoints as stable [#4471](https://github.com/DataDog/datadog-api-client-typescript/pull/4471)
* Add restore rule version endpoint in detection rules [#4458](https://github.com/DataDog/datadog-api-client-typescript/pull/4458)
* Document LLM Observability Patterns API [#4454](https://github.com/DataDog/datadog-api-client-typescript/pull/4454)
* Add OpenAPI spec for max session duration endpoint [#4449](https://github.com/DataDog/datadog-api-client-typescript/pull/4449)
* Additional Forms v2 API endpoints [#4447](https://github.com/DataDog/datadog-api-client-typescript/pull/4447)
* Add observability pipelines Generate metrics processor [#4442](https://github.com/DataDog/datadog-api-client-typescript/pull/4442)
* Add GET /api/v2/integration/slack/user-bindings to Slack integration spec [#4438](https://github.com/DataDog/datadog-api-client-typescript/pull/4438)
* Add OpenAPI spec for CSM settings endpoints [#4435](https://github.com/DataDog/datadog-api-client-typescript/pull/4435)
* Add OpenAPI spec for CSM ownership-api endpoints [#4433](https://github.com/DataDog/datadog-api-client-typescript/pull/4433)
* Add configuration field to deployment gates evaluation API [#4426](https://github.com/DataDog/datadog-api-client-typescript/pull/4426)
* Add triage endpoint and fields to IoC Explorer API docs [#4424](https://github.com/DataDog/datadog-api-client-typescript/pull/4424)
* Add GetSingleEntityContext endpoint to security monitoring spec [#4420](https://github.com/DataDog/datadog-api-client-typescript/pull/4420)
* Add int64 format and extract inline schemas [#4418](https://github.com/DataDog/datadog-api-client-typescript/pull/4418)
* Add metric filter query parameter to Cloud Cost Management tag metadata tag sources endpoint [#4416](https://github.com/DataDog/datadog-api-client-typescript/pull/4416)
* Document SendSecurityMonitoringNotificationPreview endpoint [#4410](https://github.com/DataDog/datadog-api-client-typescript/pull/4410)
* Add filter[owned_by] parameter to GET /api/v2/application_keys [#4408](https://github.com/DataDog/datadog-api-client-typescript/pull/4408)
* Add OpenAPI spec for App Builder Forms v2 API  [#4404](https://github.com/DataDog/datadog-api-client-typescript/pull/4404)
* Add JWT authentication type for Synthetics HTTP API tests [#4402](https://github.com/DataDog/datadog-api-client-typescript/pull/4402)
* Add shared dashboard list OpenAPI spec [#4396](https://github.com/DataDog/datadog-api-client-typescript/pull/4396)
* Expose usage summary keys for June SKUs [#4394](https://github.com/DataDog/datadog-api-client-typescript/pull/4394)
* Add slo_query to SLO Correction API for global correction support [#4392](https://github.com/DataDog/datadog-api-client-typescript/pull/4392)
* Add OpenAPI spec for SAML configuration endpoints [#4391](https://github.com/DataDog/datadog-api-client-typescript/pull/4391)
* Add OpenAPI spec for /api/v2/network-health-insights [#4386](https://github.com/DataDog/datadog-api-client-typescript/pull/4386)
* [error-tracking] Add Linear issue to API endpoints response schemas [#4384](https://github.com/DataDog/datadog-api-client-typescript/pull/4384)
* Add OpenAPI spec for ASM services v2 endpoint [#4382](https://github.com/DataDog/datadog-api-client-typescript/pull/4382)
* Add OpenAPI spec for OAuth2 well-known sites endpoint [#4372](https://github.com/DataDog/datadog-api-client-typescript/pull/4372)
* Add available_fields endpoint to usage summary [#4370](https://github.com/DataDog/datadog-api-client-typescript/pull/4370)
* add issue_stream to public spec  [#4366](https://github.com/DataDog/datadog-api-client-typescript/pull/4366)
* Add public OpenAPI spec for report schedule create and update [#4364](https://github.com/DataDog/datadog-api-client-typescript/pull/4364)
* Add ListWorkflows endpoint to Workflow Automation [#4361](https://github.com/DataDog/datadog-api-client-typescript/pull/4361)
* Add edited_before and viewed_before filters to ListDashboardsUsage [#4353](https://github.com/DataDog/datadog-api-client-typescript/pull/4353)
* Add tag indexing rule APIs to v2 metrics spec [#4351](https://github.com/DataDog/datadog-api-client-typescript/pull/4351)
* Add OpenAPI spec for global orgs endpoint [#4347](https://github.com/DataDog/datadog-api-client-typescript/pull/4347)
* doc ml obs Expose LLM Observability annotation endpoints [#4345](https://github.com/DataDog/datadog-api-client-typescript/pull/4345)
* Add OpenAPI spec for sourcemap-admin public endpoints [#4341](https://github.com/DataDog/datadog-api-client-typescript/pull/4341)
* RUM - Add OpenAPI spec for hardcoded retention filters [#4337](https://github.com/DataDog/datadog-api-client-typescript/pull/4337)
* Add missing query parameter to CNM aggregated connections and DNS endpoints [#4335](https://github.com/DataDog/datadog-api-client-typescript/pull/4335)
* Add RUM rate limit configuration v2 endpoints [#4333](https://github.com/DataDog/datadog-api-client-typescript/pull/4333)
* Update ListVolumesByMetricName description for Metric Name Pricing [#4331](https://github.com/DataDog/datadog-api-client-typescript/pull/4331)
* Add status-page resource to restriction policy API docs [#4327](https://github.com/DataDog/datadog-api-client-typescript/pull/4327)
* Add public OpenAPI ops for Salesforce-incidents orgs and templates [#4325](https://github.com/DataDog/datadog-api-client-typescript/pull/4325)
* Add partitioning_attributes and lookup_attributes to Log Archives spec [#4320](https://github.com/DataDog/datadog-api-client-typescript/pull/4320)
* Add OpenAPI spec for security monitoring bulk convert rules endpoint [#4318](https://github.com/DataDog/datadog-api-client-typescript/pull/4318)
* Add public OpenAPI ops for Webhooks OAuth2 client credentials [#4317](https://github.com/DataDog/datadog-api-client-typescript/pull/4317)
* Add public OpenAPI ops for Statuspage account and URL settings [#4314](https://github.com/DataDog/datadog-api-client-typescript/pull/4314)
* Add OpenAPI spec for stegadography get-widgets endpoint [#4313](https://github.com/DataDog/datadog-api-client-typescript/pull/4313)
* Add new Host Map widget infrastructure request type [#4310](https://github.com/DataDog/datadog-api-client-typescript/pull/4310)
* Add public OpenAPI ops for Opsgenie accounts CRUD [#4308](https://github.com/DataDog/datadog-api-client-typescript/pull/4308)
*  Allow llm-observability data source in formula event queries [#4304](https://github.com/DataDog/datadog-api-client-typescript/pull/4304)
* Add OpenAPI spec for APM spans-public-api trace endpoints [#4299](https://github.com/DataDog/datadog-api-client-typescript/pull/4299)
* Add DeleteSyncConfig OpenAPI endpoint for Storage Management [#4295](https://github.com/DataDog/datadog-api-client-typescript/pull/4295)
* Add OpenAPI spec for OAuth2 client endpoints [#4293](https://github.com/DataDog/datadog-api-client-typescript/pull/4293)
* Add OpenAPI specs for SCA licenses and dependency scan endpoints [#4291](https://github.com/DataDog/datadog-api-client-typescript/pull/4291)
* Allow apm metrics data source for distribution histogram request [#4286](https://github.com/DataDog/datadog-api-client-typescript/pull/4286)
* Add is_backfilled to our Status Pages degradations and maintenances API responses.  [#4278](https://github.com/DataDog/datadog-api-client-typescript/pull/4278)
* Add OpenAPI for LLM Observability dataset export batch_update clone restore and records upload SSE [#4272](https://github.com/DataDog/datadog-api-client-typescript/pull/4272)
* Add OpenAPI specs for secmon-public-api datasets endpoints [#4270](https://github.com/DataDog/datadog-api-client-typescript/pull/4270)
* Add OpenAPI specs for static-analysis-api missing endpoints [#4266](https://github.com/DataDog/datadog-api-client-typescript/pull/4266)
* RUM - add API endpoints for permanent retention filters [#4264](https://github.com/DataDog/datadog-api-client-typescript/pull/4264)
* Add siem_12mo_retention and siem_6mo_retention to usage API [#4258](https://github.com/DataDog/datadog-api-client-typescript/pull/4258)
* Add serverless_apps_dsm_fargate_tasks fields to usage metering API [#4256](https://github.com/DataDog/datadog-api-client-typescript/pull/4256)
* Add Cloud Cost Management tag_metadata months endpoint [#4254](https://github.com/DataDog/datadog-api-client-typescript/pull/4254)
* Add observability pipelines splunk HEC metrics destination [#4252](https://github.com/DataDog/datadog-api-client-typescript/pull/4252)
* Add comparison to QueryValueWidgetRequest for surfacing the change indicator feature  [#4250](https://github.com/DataDog/datadog-api-client-typescript/pull/4250)
* Support for In-App WAF policies operations [#4247](https://github.com/DataDog/datadog-api-client-typescript/pull/4247)
* Adjust TS generated clients to query extra pages unless an empty set was returned [#4244](https://github.com/DataDog/datadog-api-client-typescript/pull/4244)
* Add OpenAPI for LLM Observability dataset draft state and versions [#4242](https://github.com/DataDog/datadog-api-client-typescript/pull/4242)
* Document LLM Observability org config endpoints [#4238](https://github.com/DataDog/datadog-api-client-typescript/pull/4238)
* Add OpenAPI specs for app-builder blueprints, tags, and private query endpoints [#4236](https://github.com/DataDog/datadog-api-client-typescript/pull/4236)
* Add OpenAPI spec for IDP entity integration configs [#4235](https://github.com/DataDog/datadog-api-client-typescript/pull/4235)
* Add buffer support to remaining Observability Pipelines destinations [#4232](https://github.com/DataDog/datadog-api-client-typescript/pull/4232)
* Add critical_query / critical_recovery_query to MonitorThresholds [#4230](https://github.com/DataDog/datadog-api-client-typescript/pull/4230)
* Sync 'status_pages.yaml' files with backend [#4228](https://github.com/DataDog/datadog-api-client-typescript/pull/4228)
* Add OpenAPI spec for v2 customer org disable endpoint [#4226](https://github.com/DataDog/datadog-api-client-typescript/pull/4226)
* Add Annotations API v2 spec [#4224](https://github.com/DataDog/datadog-api-client-typescript/pull/4224)
* Document LLM Observability LLM provider integration endpoints [#4220](https://github.com/DataDog/datadog-api-client-typescript/pull/4220)
* Add ValidateAWSCCMConfig operation to AWS integration v2 spec [#4218](https://github.com/DataDog/datadog-api-client-typescript/pull/4218)
* Add baselineUserLocationsDuration to Impossible Travel rule options [#4216](https://github.com/DataDog/datadog-api-client-typescript/pull/4216)
* Add OpenAPI spec for RUM insight aggregation endpoints [#4209](https://github.com/DataDog/datadog-api-client-typescript/pull/4209)
* Add OpenAPI definitions for path-param tag_description endpoints [#4206](https://github.com/DataDog/datadog-api-client-typescript/pull/4206)
* Monitors Augmented Query Add Group By Source [#4204](https://github.com/DataDog/datadog-api-client-typescript/pull/4204)
* Add mcp step subtype to synthetics multi-step api tests [#4202](https://github.com/DataDog/datadog-api-client-typescript/pull/4202)
* Add OpenAPI specs for 36 undocumented case-rapid-api v2 endpoints [#4198](https://github.com/DataDog/datadog-api-client-typescript/pull/4198)
* Document Cloud SIEM Growth and Content owned endpoints [#4197](https://github.com/DataDog/datadog-api-client-typescript/pull/4197)
* Add API fields for jobs_monitoring_orchestrators [#4191](https://github.com/DataDog/datadog-api-client-typescript/pull/4191)
* Document LLM Observability Experiments search endpoints [#4188](https://github.com/DataDog/datadog-api-client-typescript/pull/4188)
* Add new metrics processors in Observability Pipelines [#4184](https://github.com/DataDog/datadog-api-client-typescript/pull/4184)
* Add OpenAPI spec for Model Lab API v2 endpoints [#4182](https://github.com/DataDog/datadog-api-client-typescript/pull/4182)
* Update observability pipelines databricks_zerobus destination endpoint fields to be secret [#4180](https://github.com/DataDog/datadog-api-client-typescript/pull/4180)
* Add csm_host_pro hosts agentless scanners to usage metering API [#4178](https://github.com/DataDog/datadog-api-client-typescript/pull/4178)
* Add Dashboards Usage v2 endpoints [#4176](https://github.com/DataDog/datadog-api-client-typescript/pull/4176)
* observability pipelines add tls.verify_certificate field to multiple push sources [#4174](https://github.com/DataDog/datadog-api-client-typescript/pull/4174)
* Update Synthetics downtime spec: gate write ops on default-settings and add monthly weekday positions [#4172](https://github.com/DataDog/datadog-api-client-typescript/pull/4172)
* Add TCP congestion signals to CNM aggregated connections spec [#4170](https://github.com/DataDog/datadog-api-client-typescript/pull/4170)
* Add ListReferenceTableRows endpoint to Reference Tables [#4167](https://github.com/DataDog/datadog-api-client-typescript/pull/4167)
* Cloud Cost Recommendations Search API [#4156](https://github.com/DataDog/datadog-api-client-typescript/pull/4156)
* Add Cloud Cost Management tag_metadata endpoints [#4154](https://github.com/DataDog/datadog-api-client-typescript/pull/4154)
* feat - Add data-jobs alert monitor type support [#4147](https://github.com/DataDog/datadog-api-client-typescript/pull/4147)
* Add display_block interaction type to LLM Obs annotation queues [#4143](https://github.com/DataDog/datadog-api-client-typescript/pull/4143)
* Add exclude-attribute processor to logs pipelines [#4121](https://github.com/DataDog/datadog-api-client-typescript/pull/4121)
* Add missing scorecards OpenAPI specs [#4119](https://github.com/DataDog/datadog-api-client-typescript/pull/4119)
* Adding valid tokens to Splunk and HTTP server source [#4112](https://github.com/DataDog/datadog-api-client-typescript/pull/4112)
* Add escalation policy routing action with support hours and acknowledgment timeout to On-Call routing rules [#4077](https://github.com/DataDog/datadog-api-client-typescript/pull/4077)
* Add created_at/modified_at to LLM Obs annotation queue interaction responses [#3975](https://github.com/DataDog/datadog-api-client-typescript/pull/3975)

### Removed
* Remove deprecated incident services APIs (/api/v2/services) [#4463](https://github.com/DataDog/datadog-api-client-typescript/pull/4463)
* Make fleet-automation clusters and instrumented_pods specs private [#4443](https://github.com/DataDog/datadog-api-client-typescript/pull/4443)

### Changed
* Add DELETE user-binding endpoint to Microsoft Teams Integration spec [#4451](https://github.com/DataDog/datadog-api-client-typescript/pull/4451)
* Add Google Chat organizations, delegated-user, and target-audience OpenAPI operations [#4406](https://github.com/DataDog/datadog-api-client-typescript/pull/4406)
* Update param spec for GET experiments in LLM Observability [#4357](https://github.com/DataDog/datadog-api-client-typescript/pull/4357)
* Add risk-scores entityID spec [#4343](https://github.com/DataDog/datadog-api-client-typescript/pull/4343)
* Update PAT and SAT api spec [#4301](https://github.com/DataDog/datadog-api-client-typescript/pull/4301)
* Rename Tiers for Org Group Policies and Remove Include Memberships Support [#4240](https://github.com/DataDog/datadog-api-client-typescript/pull/4240)
* Document LLM Observability span search and data deletion endpoints [#4213](https://github.com/DataDog/datadog-api-client-typescript/pull/4213)

### Deprecated
* Deprecate bulk tag config API endpoints [#4440](https://github.com/DataDog/datadog-api-client-typescript/pull/4440)
* Move MuteFindings operation to private spec [#4422](https://github.com/DataDog/datadog-api-client-typescript/pull/4422)

### Fixed
* Fix RUM casing in descriptions and summaries [#4368](https://github.com/DataDog/datadog-api-client-typescript/pull/4368)
* Reconcile SIEM historical detections OpenAPI with current schema [#4277](https://github.com/DataDog/datadog-api-client-typescript/pull/4277)
* security-monitoring - Change histsignals/search method from GET to POST [#4268](https://github.com/DataDog/datadog-api-client-typescript/pull/4268)

### Security
* [CRED-2625] Redact Authorization (Bearer) header in debug logRequest [#4168](https://github.com/DataDog/datadog-api-client-typescript/pull/4168)

## 1.58.0/2026-05-15

### Added
* Add Compliance Findings rule-based view endpoint to OpenAPI v2 [#4145](https://github.com/DataDog/datadog-api-client-typescript/pull/4145)
* Add window[seconds] query parameter for look back [#4141](https://github.com/DataDog/datadog-api-client-typescript/pull/4141)
* Add OpenAPI spec for cost-planning-api commitment program endpoints [#4136](https://github.com/DataDog/datadog-api-client-typescript/pull/4136)
* Add regression fields to Error Tracking API responses [#4134](https://github.com/DataDog/datadog-api-client-typescript/pull/4134)
* Add OpenAPI for Cloud Cost Management anomalies endpoints [#4129](https://github.com/DataDog/datadog-api-client-typescript/pull/4129)
* Allow errors data source in formula event queries for dashboards [#4118](https://github.com/DataDog/datadog-api-client-typescript/pull/4118)
* Document Cloud Cost Management v2 tags and tag_keys endpoints [#4117](https://github.com/DataDog/datadog-api-client-typescript/pull/4117)
* Add OpenAPI definition for CCM ListCostTagDescriptions [#4109](https://github.com/DataDog/datadog-api-client-typescript/pull/4109)
* Add OpenAPI spec for current user endpoints [#4101](https://github.com/DataDog/datadog-api-client-typescript/pull/4101)
* Add state filter for Search Error Tracking Issues API [#4091](https://github.com/DataDog/datadog-api-client-typescript/pull/4091)
* Add OpenAPI spec for email transport webhook intake [#4087](https://github.com/DataDog/datadog-api-client-typescript/pull/4087)
* Add integration_type for Microsoft Teams to IncidentIntegrationMetadataAttributes [#4085](https://github.com/DataDog/datadog-api-client-typescript/pull/4085)
* Add cross_org_uuids to v2 query endpoints [#4081](https://github.com/DataDog/datadog-api-client-typescript/pull/4081)
* Add GKE Autopilot usage types to API documentation [#4071](https://github.com/DataDog/datadog-api-client-typescript/pull/4071)
* Add session interaction type to LLM Observability API spec [#4069](https://github.com/DataDog/datadog-api-client-typescript/pull/4069)
* Add OpenAPI spec for authn-validation /api/v2/validate endpoint [#4067](https://github.com/DataDog/datadog-api-client-typescript/pull/4067)
* Add OpenAPI definitions for CCM status endpoints [#4065](https://github.com/DataDog/datadog-api-client-typescript/pull/4065)
* Add style and sort to TreeMapWidgetRequest and sort to SunburstWidgetRequest for Dashboards [#4045](https://github.com/DataDog/datadog-api-client-typescript/pull/4045)
* Add `compression_method` field to Log Archives [#4043](https://github.com/DataDog/datadog-api-client-typescript/pull/4043)
* Cloud inventory api sync config endpoint documentation [#4041](https://github.com/DataDog/datadog-api-client-typescript/pull/4041)
* Add Point Plot widget to dashboard API spec [#4037](https://github.com/DataDog/datadog-api-client-typescript/pull/4037)
* Add backfilled degradation and maintenance endpoints to Status Pages [#4035](https://github.com/DataDog/datadog-api-client-typescript/pull/4035)
* Add Cloud Cost Management ListCostOCIConfigs endpoint [#4033](https://github.com/DataDog/datadog-api-client-typescript/pull/4033)
* Add Observability pipelines databricks_zerobus destination [#4021](https://github.com/DataDog/datadog-api-client-typescript/pull/4021)
* Add infra_storage_mgmt_objects_count_avg fields to usage summary API [#4019](https://github.com/DataDog/datadog-api-client-typescript/pull/4019)
* RUM - Add Source Map Intake API endpoint specification [#4017](https://github.com/DataDog/datadog-api-client-typescript/pull/4017)
* Document bulk delete security monitoring rules endpoint [#4010](https://github.com/DataDog/datadog-api-client-typescript/pull/4010)
* Add compliance_host to Agentless Scanning scan options [#4008](https://github.com/DataDog/datadog-api-client-typescript/pull/4008)
* Add MuteSecurityFindings endpoint spec [#3993](https://github.com/DataDog/datadog-api-client-typescript/pull/3993)
* Add OpenAPI documentation for Synthetics downtime endpoints [#3991](https://github.com/DataDog/datadog-api-client-typescript/pull/3991)
* Add feature_flags_config_requests to usage summary API [#3930](https://github.com/DataDog/datadog-api-client-typescript/pull/3930)
* Add specs for ListOrgsV2 and DeleteUserInvitations [#3889](https://github.com/DataDog/datadog-api-client-typescript/pull/3889)
* Add infra_host_basic and eph_infra_host_basic to usage metering API [#3829](https://github.com/DataDog/datadog-api-client-typescript/pull/3829)

### Changed
* Mark email transport webhook endpoint as private [#4125](https://github.com/DataDog/datadog-api-client-typescript/pull/4125)
* Mark Test Optimization endpoints as stable [#4029](https://github.com/DataDog/datadog-api-client-typescript/pull/4029)
* Document Annotations label schema API for AI Observability [#4025](https://github.com/DataDog/datadog-api-client-typescript/pull/4025)
* Security Monitoring - expand learningDuration and forgetAfter to support up to 30 days [#3942](https://github.com/DataDog/datadog-api-client-typescript/pull/3942)

### Removed
* Remove deprecated incident teams endpoints [#4097](https://github.com/DataDog/datadog-api-client-typescript/pull/4097)
* Remove deprecated allocation key fields from feature flags API [#3981](https://github.com/DataDog/datadog-api-client-typescript/pull/3981)

### Fixed
* Widgets API - add complete create/update example for cloud_cost_summary [#4061](https://github.com/DataDog/datadog-api-client-typescript/pull/4061)
* Fix Org Groups pagination response shape (meta.page + links) [#4047](https://github.com/DataDog/datadog-api-client-typescript/pull/4047)
* Clarify metrics API query strings [#4027](https://github.com/DataDog/datadog-api-client-typescript/pull/4027)

### Deprecated
* Update Status Pages API documentation to reflect deprecation of creating a published status page [#4002](https://github.com/DataDog/datadog-api-client-typescript/pull/4002)

## 1.57.0/2026-04-24

### Changed
* Add GET OrgGroupPolicy and OrgGroupPolicyOverride, Add policy_type/enforcement_tier fields, Remove enforced_at field [#4000](https://github.com/DataDog/datadog-api-client-typescript/pull/4000)
* Rename pat_uuid to pat_id and remove alias field from PAT spec [#3989](https://github.com/DataDog/datadog-api-client-typescript/pull/3989)
* Add GET OrgGroupPolicy and OrgGroupPolicyOverride, Add policy_type/enforcement_tier fields, Remove enforced_at field [#3962](https://github.com/DataDog/datadog-api-client-typescript/pull/3962)
* Rename pat_uuid to pat_id and remove alias field from PAT spec [#3948](https://github.com/DataDog/datadog-api-client-typescript/pull/3948)
* Security Monitoring - Revert rename of historical job API endpoints to threat hunting [#3921](https://github.com/DataDog/datadog-api-client-typescript/pull/3921)

### Removed
* Remove unsupported operators from CCM Custom Allocation Rules feature [#3985](https://github.com/DataDog/datadog-api-client-typescript/pull/3985)

### Added
* Add us2.ddog-gov.com. [#3979](https://github.com/DataDog/datadog-api-client-typescript/pull/3979)
* Add OpenAPI documentation for LLM Observability eval config CRUD endpoints [#3971](https://github.com/DataDog/datadog-api-client-typescript/pull/3971)
* Add OpenAPI spec for v2 Synthetics test result endpoints [#3970](https://github.com/DataDog/datadog-api-client-typescript/pull/3970)
* Document signals triage update endpoints [#3968](https://github.com/DataDog/datadog-api-client-typescript/pull/3968)
* Security notifications - Add SAST and secret rule types [#3954](https://github.com/DataDog/datadog-api-client-typescript/pull/3954)
* Add OpenAPI documentation for list and get indicators of compromise endpoints [#3944](https://github.com/DataDog/datadog-api-client-typescript/pull/3944)
* Cloud SIEM - Document content packs SIEM endpoints [#3940](https://github.com/DataDog/datadog-api-client-typescript/pull/3940)
* Add API spec for security monitoring terraform export endpoints [#3915](https://github.com/DataDog/datadog-api-client-typescript/pull/3915)
* Add missing params to ListCustomCostsFiles [#3909](https://github.com/DataDog/datadog-api-client-typescript/pull/3909)
* Add unstable PUT /api/v2/anonymize_users endpoint [#3878](https://github.com/DataDog/datadog-api-client-typescript/pull/3878)
* Add query type schemas for timeseries-query data sources [#3853](https://github.com/DataDog/datadog-api-client-typescript/pull/3853)

## 1.56.0/2026-04-16

### Added
* Add domain prefix filter query parameter to list status pages API [#3932](https://github.com/DataDog/datadog-api-client-typescript/pull/3932)
* Add OpenAPI spec for Bits AI SRE investigations [#3919](https://github.com/DataDog/datadog-api-client-typescript/pull/3919)
* Add team and assignee filters for Search Error Tracking Issues API [#3913](https://github.com/DataDog/datadog-api-client-typescript/pull/3913)
* Add Product Analytics widget definitions [#3907](https://github.com/DataDog/datadog-api-client-typescript/pull/3907)
* Add OpenAPI spec for Dashboard Secure Embed endpoints [#3905](https://github.com/DataDog/datadog-api-client-typescript/pull/3905)
* Add fleet tracers, clusters, and instrumented pods endpoints [#3903](https://github.com/DataDog/datadog-api-client-typescript/pull/3903)
* Add public POST/PATCH endpoints for Flaky Tests Management policies [#3901](https://github.com/DataDog/datadog-api-client-typescript/pull/3901)
* Add CCM spend usage type breakdown fields [#3899](https://github.com/DataDog/datadog-api-client-typescript/pull/3899)
* Adding all Observability Pipeline new hec_token related features into the api [#3895](https://github.com/DataDog/datadog-api-client-typescript/pull/3895)
* Adding compression optional field to Amazon S3 source [#3887](https://github.com/DataDog/datadog-api-client-typescript/pull/3887)
* Add Annotations endpoints [#3882](https://github.com/DataDog/datadog-api-client-typescript/pull/3882)
* Add Org Groups API specification [#3880](https://github.com/DataDog/datadog-api-client-typescript/pull/3880)
* Add Obs Pipelines Elasticsearch metrics destination and new fields [#3865](https://github.com/DataDog/datadog-api-client-typescript/pull/3865)
* Add OpenAPI spec for Bits AI SRE investigations [#3863](https://github.com/DataDog/datadog-api-client-typescript/pull/3863)
* Add PAT/SAT management API endpoints [#3858](https://github.com/DataDog/datadog-api-client-typescript/pull/3858)
* Add OpenAPI documentation for signal investigation queries and suggested actions endpoints [#3852](https://github.com/DataDog/datadog-api-client-typescript/pull/3852)
* add api spec for feature flags allocations and exposure schedules endpoints [#3843](https://github.com/DataDog/datadog-api-client-typescript/pull/3843)
* Add Publish and Unpublish API documentation for Status Pages [#3838](https://github.com/DataDog/datadog-api-client-typescript/pull/3838)
* feat: add drag and drop as new synthetics browser step type  [#3831](https://github.com/DataDog/datadog-api-client-typescript/pull/3831)
* Allow monitor notification rule on restriction policy [#3823](https://github.com/DataDog/datadog-api-client-typescript/pull/3823)
* Add support for configuring Splunk sourcetype in Custom Destinations [#3803](https://github.com/DataDog/datadog-api-client-typescript/pull/3803)
* Add OpenAPI documentation for scorecards endpoints [#3434](https://github.com/DataDog/datadog-api-client-typescript/pull/3434)

### Fixed
* fix(formatter): use primitive type instead of schema name in get_response_type (AAWF-1199) [#3916](https://github.com/DataDog/datadog-api-client-typescript/pull/3916)
* Add security_signals to SecurityMonitoringStandardDataSource [#3884](https://github.com/DataDog/datadog-api-client-typescript/pull/3884)

### Changed
* Update SearchFlakyTests endpoint documentation [#3868](https://github.com/DataDog/datadog-api-client-typescript/pull/3868)

## 1.55.0/2026-04-16

### Added
* Add domain prefix filter query parameter to list status pages API [#3932](https://github.com/DataDog/datadog-api-client-typescript/pull/3932)
* Add OpenAPI spec for Bits AI SRE investigations [#3919](https://github.com/DataDog/datadog-api-client-typescript/pull/3919)
* Add Product Analytics widget definitions [#3907](https://github.com/DataDog/datadog-api-client-typescript/pull/3907)
* Add OpenAPI spec for Dashboard Secure Embed endpoints [#3905](https://github.com/DataDog/datadog-api-client-typescript/pull/3905)
* Add fleet tracers, clusters, and instrumented pods endpoints [#3903](https://github.com/DataDog/datadog-api-client-typescript/pull/3903)
* Add public POST/PATCH endpoints for Flaky Tests Management policies [#3901](https://github.com/DataDog/datadog-api-client-typescript/pull/3901)
* Add CCM spend usage type breakdown fields [#3899](https://github.com/DataDog/datadog-api-client-typescript/pull/3899)
* Adding all Observability Pipeline new hec_token related features into the api [#3895](https://github.com/DataDog/datadog-api-client-typescript/pull/3895)
* Adding compression optional field to Amazon S3 source [#3887](https://github.com/DataDog/datadog-api-client-typescript/pull/3887)
* Add Annotations endpoints [#3882](https://github.com/DataDog/datadog-api-client-typescript/pull/3882)
* Add Org Groups API specification [#3880](https://github.com/DataDog/datadog-api-client-typescript/pull/3880)
* Add Obs Pipelines Elasticsearch metrics destination and new fields [#3865](https://github.com/DataDog/datadog-api-client-typescript/pull/3865)
* Add OpenAPI spec for Bits AI SRE investigations [#3863](https://github.com/DataDog/datadog-api-client-typescript/pull/3863)
* Add PAT/SAT management API endpoints [#3858](https://github.com/DataDog/datadog-api-client-typescript/pull/3858)
* Add OpenAPI documentation for signal investigation queries and suggested actions endpoints [#3852](https://github.com/DataDog/datadog-api-client-typescript/pull/3852)
* add api spec for feature flags allocations and exposure schedules endpoints [#3843](https://github.com/DataDog/datadog-api-client-typescript/pull/3843)
* Add Publish and Unpublish API documentation for Status Pages [#3838](https://github.com/DataDog/datadog-api-client-typescript/pull/3838)
* feat: add drag and drop as new synthetics browser step type  [#3831](https://github.com/DataDog/datadog-api-client-typescript/pull/3831)
* Allow monitor notification rule on restriction policy [#3823](https://github.com/DataDog/datadog-api-client-typescript/pull/3823)
* Add support for configuring Splunk sourcetype in Custom Destinations [#3803](https://github.com/DataDog/datadog-api-client-typescript/pull/3803)
* Add OpenAPI documentation for scorecards endpoints [#3434](https://github.com/DataDog/datadog-api-client-typescript/pull/3434)

### Fixed
* fix(formatter): use primitive type instead of schema name in get_response_type (AAWF-1199) [#3916](https://github.com/DataDog/datadog-api-client-typescript/pull/3916)
* Add security_signals to SecurityMonitoringStandardDataSource [#3884](https://github.com/DataDog/datadog-api-client-typescript/pull/3884)

### Changed
* Update SearchFlakyTests endpoint documentation [#3868](https://github.com/DataDog/datadog-api-client-typescript/pull/3868)

## 1.54.0/2026-04-01

### Added
* Add Synthetics test file upload and download endpoints [#3825](https://github.com/DataDog/datadog-api-client-typescript/pull/3825)
* document v2 stable mcnulty-web-py3 endpoints [#3821](https://github.com/DataDog/datadog-api-client-typescript/pull/3821)
* document synthetics API to retrieve fast test result [#3794](https://github.com/DataDog/datadog-api-client-typescript/pull/3794)
* Add description field to widget definition schemas [#3778](https://github.com/DataDog/datadog-api-client-typescript/pull/3778)
* Add Widgets API v2 OpenAPI spec [#3776](https://github.com/DataDog/datadog-api-client-typescript/pull/3776)
* Add bulk triage endpoints for security monitoring signals [#3774](https://github.com/DataDog/datadog-api-client-typescript/pull/3774)
* Add cost_aggregation parameter to GetEstimatedCostByOrg [#3764](https://github.com/DataDog/datadog-api-client-typescript/pull/3764)
* Add new endpoints for Test Optimization settings for service [#3754](https://github.com/DataDog/datadog-api-client-typescript/pull/3754)
* dashboards - Add DashboardTab schema and tabs property to Dashboard spec [#3751](https://github.com/DataDog/datadog-api-client-typescript/pull/3751)
* Add WildcardWidgetDefinition to Dashboard spec [#3746](https://github.com/DataDog/datadog-api-client-typescript/pull/3746)
* Add feature flags public api endpoints to api spec [#3738](https://github.com/DataDog/datadog-api-client-typescript/pull/3738)
* Use openapi-transformer split mechanism for full spec generation [#3735](https://github.com/DataDog/datadog-api-client-typescript/pull/3735)
* Add v2 deployment gates evaluation endpoints [#3734](https://github.com/DataDog/datadog-api-client-typescript/pull/3734)
* Make datadog agent source address configurable in Observability Pipelines [#3725](https://github.com/DataDog/datadog-api-client-typescript/pull/3725)
* Add OpenAPI documentation for keep_unmatched field in ocsf mapper processor  [#3718](https://github.com/DataDog/datadog-api-client-typescript/pull/3718)
* Add Batch Rows Query Endpoint to Reference Tables API spec [#3712](https://github.com/DataDog/datadog-api-client-typescript/pull/3712)
* Add apm_metrics query support to dashboard OpenAPI spec [#3706](https://github.com/DataDog/datadog-api-client-typescript/pull/3706)
* Add Observability Pipelines Amazon S3 Generic destination [#3698](https://github.com/DataDog/datadog-api-client-typescript/pull/3698)
* [OPA-4681] Update Public API for Splunk HEC destination indexed_fields [#3690](https://github.com/DataDog/datadog-api-client-typescript/pull/3690)
* RUM - simplify cross-product sampling descriptions on rum-retention-filters API docs [#3614](https://github.com/DataDog/datadog-api-client-typescript/pull/3614)
* Add `name_aliases` field to `PermissionAttributes` for `ListPermissions` endpoint [#3612](https://github.com/DataDog/datadog-api-client-typescript/pull/3612)
* Add audit track to list of available org connections [#3604](https://github.com/DataDog/datadog-api-client-typescript/pull/3604)
* Add partial hierarchy selection to team sync endpoints [#3592](https://github.com/DataDog/datadog-api-client-typescript/pull/3592)
* Add support for composite queries on monitor variables [#3587](https://github.com/DataDog/datadog-api-client-typescript/pull/3587)
* Adds OpenTelemetry source support for metrics pipelines [#3581](https://github.com/DataDog/datadog-api-client-typescript/pull/3581)
* Add Edge Devices Monitoring fields to usage summary API [#3573](https://github.com/DataDog/datadog-api-client-typescript/pull/3573)
* Add Network Path fields to usage summary API [#3569](https://github.com/DataDog/datadog-api-client-typescript/pull/3569)
* Add OCI support to Cloud Security Management Enterprise usage fields [#3546](https://github.com/DataDog/datadog-api-client-typescript/pull/3546)
* Add bad events support in metric SLOs [#3541](https://github.com/DataDog/datadog-api-client-typescript/pull/3541)
* dashboards - Add DashboardTab schema and tabs property to Dashboard spec [#3491](https://github.com/DataDog/datadog-api-client-typescript/pull/3491)
* Timeseries Request Style supports value labels field [#3432](https://github.com/DataDog/datadog-api-client-typescript/pull/3432)
* Add specs for new ccm_config endpoints [#3273](https://github.com/DataDog/datadog-api-client-typescript/pull/3273)
* Add Sankey widget definition to Dashboards api specs [#3225](https://github.com/DataDog/datadog-api-client-typescript/pull/3225)

### Fixed
* Fix consistency issues in security monitoring signal triage routes [#3810](https://github.com/DataDog/datadog-api-client-typescript/pull/3810)
* Add pageStart extension to case management pagination [#3786](https://github.com/DataDog/datadog-api-client-typescript/pull/3786)
* Fix consistency issues in security monitoring signal triage routes [#3773](https://github.com/DataDog/datadog-api-client-typescript/pull/3773)

### Deprecated
* Deprecate ListVulnerabilities endpoint [#3768](https://github.com/DataDog/datadog-api-client-typescript/pull/3768)
* Deprecate appsecspans datasource in SecurityMonitoringStandardDataSource [#3714](https://github.com/DataDog/datadog-api-client-typescript/pull/3714)

### Changed
* Add sample_attribute to log exclusion filter [#3762](https://github.com/DataDog/datadog-api-client-typescript/pull/3762)
* Add tags and description fields to the logs nested pipeline type LogsPipelineProcessor [#3742](https://github.com/DataDog/datadog-api-client-typescript/pull/3742)
* Update documentation for api/v2/metrics endpoint [#3723](https://github.com/DataDog/datadog-api-client-typescript/pull/3723)
* Use repository_id in DORA deployment GET docs [#3609](https://github.com/DataDog/datadog-api-client-typescript/pull/3609)
* Observability Pipelines - Updating descriptions and making the tags field optional not required [#3548](https://github.com/DataDog/datadog-api-client-typescript/pull/3548)
* Fix Restriction Policies API documentation - add missing resource types [#3467](https://github.com/DataDog/datadog-api-client-typescript/pull/3467)

## 1.53.0/2026-03-06

### Added
* Billing_plan field deprecation - correction start date [#3590](https://github.com/DataDog/datadog-api-client-typescript/pull/3590)
* Add ci_code_coverage_committers to usage API [#3585](https://github.com/DataDog/datadog-api-client-typescript/pull/3585)
* Expose usage-attribution-types publicly and update attribution descriptions [#3583](https://github.com/DataDog/datadog-api-client-typescript/pull/3583)
* Add new param to api/v2/metrics [#3571](https://github.com/DataDog/datadog-api-client-typescript/pull/3571)
* Add FormulaAndFunctionEventQueryGroupByFields schema to support flat group_by form [#3565](https://github.com/DataDog/datadog-api-client-typescript/pull/3565)
* billing_plan field deprecation in billable-summary endpoint [#3557](https://github.com/DataDog/datadog-api-client-typescript/pull/3557)
* Add OpenAPI spec for LLM Observability Experiments API [#3553](https://github.com/DataDog/datadog-api-client-typescript/pull/3553)
* Add missing persona_mapping endpoints [#3531](https://github.com/DataDog/datadog-api-client-typescript/pull/3531)
* Adding Observability Pipelines Secret Management feature support [#3526](https://github.com/DataDog/datadog-api-client-typescript/pull/3526)
* Add Maintenances and minor updates to Status Pages API [#3521](https://github.com/DataDog/datadog-api-client-typescript/pull/3521)
* Introduce api/v2/integration API endpoint [#3507](https://github.com/DataDog/datadog-api-client-typescript/pull/3507)
* Add OpenAPI spec for Change Management endpoints [#3503](https://github.com/DataDog/datadog-api-client-typescript/pull/3503)
* Workflow Automation - Add Form Trigger [#3501](https://github.com/DataDog/datadog-api-client-typescript/pull/3501)
* Add sort parameter to detection rules list endpoint [#3495](https://github.com/DataDog/datadog-api-client-typescript/pull/3495)
* Add public documentation on NDM interface tags endpoint [#3489](https://github.com/DataDog/datadog-api-client-typescript/pull/3489)
* Add documentation for POST api/v2/incidents/import [#3482](https://github.com/DataDog/datadog-api-client-typescript/pull/3482)
* Post an event v2 API - add a new enum value to links.category field and add pattern validation on changed_resource.name field [#3479](https://github.com/DataDog/datadog-api-client-typescript/pull/3479)
* Add receives_permissions_from field to Roles API [#3465](https://github.com/DataDog/datadog-api-client-typescript/pull/3465)
* Added support for Google Chat Organization Handles Public API [#3461](https://github.com/DataDog/datadog-api-client-typescript/pull/3461)
* Adding custom mapper support to Observability Pipelines OCSF Mapper [#3456](https://github.com/DataDog/datadog-api-client-typescript/pull/3456)
* Add seats API v2 endpoints with error responses and required fields [#3450](https://github.com/DataDog/datadog-api-client-typescript/pull/3450)
* Add Network Path test endpoints to v2 spec [#3400](https://github.com/DataDog/datadog-api-client-typescript/pull/3400)
* Add OpenAPI documentation for cloud-auth-config service [#3343](https://github.com/DataDog/datadog-api-client-typescript/pull/3343)
* Add suppression sort by create date [#3313](https://github.com/DataDog/datadog-api-client-typescript/pull/3313)

### Deprecated
* Mark legacy non-FnF query fields and WidgetEvent as deprecated in dashboard spec + update Distribuition docs [#3561](https://github.com/DataDog/datadog-api-client-typescript/pull/3561)

### Fixed
* Fix WidgetNewFixedSpan - timestamps are milliseconds not seconds [#3513](https://github.com/DataDog/datadog-api-client-typescript/pull/3513)
* Increase validation limit on integration type [#3497](https://github.com/DataDog/datadog-api-client-typescript/pull/3497)

## 1.52.0/2026-02-17

### Fixed
* Add mandatory filter env parameter to APM services endpoint [#3477](https://github.com/DataDog/datadog-api-client-typescript/pull/3477)
* Resolve issue where the go client cannot resolve between memoryBuffer and memoryBufferSize options [#3469](https://github.com/DataDog/datadog-api-client-typescript/pull/3469)
* [CWS-5817] Add workload_activity rule type to OpenAPI spec [#3387](https://github.com/DataDog/datadog-api-client-typescript/pull/3387)
* Modify api spec description of create postmortem attachment [#3385](https://github.com/DataDog/datadog-api-client-typescript/pull/3385)
* Update some SDS status codes [#3293](https://github.com/DataDog/datadog-api-client-typescript/pull/3293)
* Update api/v2/incidents/id/attachment endpoints documentation [#3231](https://github.com/DataDog/datadog-api-client-typescript/pull/3231)
* chore: unused dep es6-promise [#2942](https://github.com/DataDog/datadog-api-client-typescript/pull/2942)

### Added
* Add new endpoints for Code Coverage summary information [#3463](https://github.com/DataDog/datadog-api-client-typescript/pull/3463)
* [Workflow Automation] Add allowedValues to InputSchemaParameters [#3460](https://github.com/DataDog/datadog-api-client-typescript/pull/3460)
* Cloud SIEM - Add instantaneousBaseline to anomaly detection options [#3458](https://github.com/DataDog/datadog-api-client-typescript/pull/3458)
* Adding when full option to the Memory Buffer options as well [#3454](https://github.com/DataDog/datadog-api-client-typescript/pull/3454)
* Add OpenAPI documentation for cache property in dedupe processor in observability pipelines  [#3452](https://github.com/DataDog/datadog-api-client-typescript/pull/3452)
* Adding Buffer options to Observability Pipeline Destinations [#3429](https://github.com/DataDog/datadog-api-client-typescript/pull/3429)
* Add Descriptions for OCI Integrations Endpoint OpenAPI Spec [#3414](https://github.com/DataDog/datadog-api-client-typescript/pull/3414)
* Sync rum-replay endpoints with backend for public documentation [#3413](https://github.com/DataDog/datadog-api-client-typescript/pull/3413)
* Add OpenAPI documentation for security monitoring content packs endpoints [#3403](https://github.com/DataDog/datadog-api-client-typescript/pull/3403)
* Create OpenAPI for incidents config postmortem templates [#3398](https://github.com/DataDog/datadog-api-client-typescript/pull/3398)
* Add case-management-project resource type for restriction policies [#3389](https://github.com/DataDog/datadog-api-client-typescript/pull/3389)
* Add Project and NotificationRule API specs for Case Management [#3381](https://github.com/DataDog/datadog-api-client-typescript/pull/3381)
* Add OpenAPI documentation for case-rapid-api relationship endpoints [#3379](https://github.com/DataDog/datadog-api-client-typescript/pull/3379)
* Add new products to usage API docs for ccm_spend_monitored_pro and ccm_spend_monitored_ent [#3373](https://github.com/DataDog/datadog-api-client-typescript/pull/3373)
* Expose use_legacy_search_syntax flag in the Observability Pipelines API [#3367](https://github.com/DataDog/datadog-api-client-typescript/pull/3367)
* Added spec for flex_logs_starter [#3365](https://github.com/DataDog/datadog-api-client-typescript/pull/3365)
* Update api spec with additional monitor notification presets [#3363](https://github.com/DataDog/datadog-api-client-typescript/pull/3363)
* Add public patch DORA deployment endpoint [#3357](https://github.com/DataDog/datadog-api-client-typescript/pull/3357)
* Add On-Call Trigger to Workflow Automation Public API [#3353](https://github.com/DataDog/datadog-api-client-typescript/pull/3353)
* Add UpdateFlakyTestState endpoint to Flaky Test Management API [#3349](https://github.com/DataDog/datadog-api-client-typescript/pull/3349)
* Update api spec with additional monitor notification presets [#3345](https://github.com/DataDog/datadog-api-client-typescript/pull/3345)
* Add order_by field to timeseries widget request schema [#3339](https://github.com/DataDog/datadog-api-client-typescript/pull/3339)
* Add budget validation endpoints [#3337](https://github.com/DataDog/datadog-api-client-typescript/pull/3337)
* Remove x-unstable property from security findings Jira issues endpoints [#3335](https://github.com/DataDog/datadog-api-client-typescript/pull/3335)
* Add tags support to Logs Indexes API [#3332](https://github.com/DataDog/datadog-api-client-typescript/pull/3332)
* Add OpenAPI specification for ServiceNow integration [#3330](https://github.com/DataDog/datadog-api-client-typescript/pull/3330)
* Add support for routes in datadog logs destination [#3324](https://github.com/DataDog/datadog-api-client-typescript/pull/3324)
* Create OpenAPI for HAMR endpoints [#3321](https://github.com/DataDog/datadog-api-client-typescript/pull/3321)
* Create OpenAPI for incidents config global endpoints [#3319](https://github.com/DataDog/datadog-api-client-typescript/pull/3319)
* Add Synthetics suites CRUD endpoints [#3317](https://github.com/DataDog/datadog-api-client-typescript/pull/3317)
* security_monitoring - Document rules bulk export [#3307](https://github.com/DataDog/datadog-api-client-typescript/pull/3307)
* Adding datastream to Open Search destination and adding Auth Strategy for Observability Pipeline API [#3305](https://github.com/DataDog/datadog-api-client-typescript/pull/3305)
* Add OpenAPI for entity risk score api  [#3303](https://github.com/DataDog/datadog-api-client-typescript/pull/3303)
* Add OpenAPI specification for collab-general service [#3301](https://github.com/DataDog/datadog-api-client-typescript/pull/3301)
* Create OpenAPI for SLO status endpoint [#3300](https://github.com/DataDog/datadog-api-client-typescript/pull/3300)
* Add missing incident attachments documentation [#3290](https://github.com/DataDog/datadog-api-client-typescript/pull/3290)
* Add Network Path Monitors to API Docs [#3288](https://github.com/DataDog/datadog-api-client-typescript/pull/3288)
* Update metrics all-tags endpoint documentation [#3282](https://github.com/DataDog/datadog-api-client-typescript/pull/3282)
* Add Status Pages API specs [#3260](https://github.com/DataDog/datadog-api-client-typescript/pull/3260)
* Add `custom/rulesets` endpoints [#3248](https://github.com/DataDog/datadog-api-client-typescript/pull/3248)
* Add Synthetics suites CRUD endpoints [#3223](https://github.com/DataDog/datadog-api-client-typescript/pull/3223)
* Add suppressions to SensitiveDataScannerRule resource [#3213](https://github.com/DataDog/datadog-api-client-typescript/pull/3213)
* Support decimal sample_rate for RUM retention filters [#3111](https://github.com/DataDog/datadog-api-client-typescript/pull/3111)

### Changed
* [SDTEST-3293] Add history field to flaky test management API [#3430](https://github.com/DataDog/datadog-api-client-typescript/pull/3430)
* Make id required in patch status pages request schemas, id and attributes required in post/patch status pages request schemas [#3369](https://github.com/DataDog/datadog-api-client-typescript/pull/3369)
* Fix GetBudget endpoint to return BudgetWithEntries instead of BudgetValidationRequest [#3351](https://github.com/DataDog/datadog-api-client-typescript/pull/3351)
* Update permissions in docs api for apm retention filters [#3341](https://github.com/DataDog/datadog-api-client-typescript/pull/3341)
* Vulnerabilities-SBOM endpoints GA - Remove `x-unstable` [#3309](https://github.com/DataDog/datadog-api-client-typescript/pull/3309)
* Add pagination and sorting parameters on suppression list [#3275](https://github.com/DataDog/datadog-api-client-typescript/pull/3275)
* Changed Metric SLO to support SLI specification [#3035](https://github.com/DataDog/datadog-api-client-typescript/pull/3035)

### Deprecated
* Mark restricted_roles as deprecated [#3297](https://github.com/DataDog/datadog-api-client-typescript/pull/3297)

## 1.51.0/2026-01-15

### Added
* Add subtest for synthetics multistep tests [#3270](https://github.com/DataDog/datadog-api-client-typescript/pull/3270)
* feat - Add data-quality alert monitor type support [#3266](https://github.com/DataDog/datadog-api-client-typescript/pull/3266)
* Add a new end point that allows the SPA recommendation to be called without the shard parameter [#3252](https://github.com/DataDog/datadog-api-client-typescript/pull/3252)
* Add Critical Assets specs to security_monitoring feature [#3244](https://github.com/DataDog/datadog-api-client-typescript/pull/3244)
* Add new Observability Pipelines components [#3233](https://github.com/DataDog/datadog-api-client-typescript/pull/3233)
* Specify accepted types for UpsertRows values [#3219](https://github.com/DataDog/datadog-api-client-typescript/pull/3219)
* Add subtest for synthetics multistep tests [#3197](https://github.com/DataDog/datadog-api-client-typescript/pull/3197)
* Add `query` param in rules list endpoint [#3181](https://github.com/DataDog/datadog-api-client-typescript/pull/3181)
* Add Security Findings Public API beta endpoints [#3138](https://github.com/DataDog/datadog-api-client-typescript/pull/3138)
* Add bar chart widget to Dashboards API [#3086](https://github.com/DataDog/datadog-api-client-typescript/pull/3086)
* Update distribution and heatmap's `markers` ,`num_buckets` properties and allowed request/query [#3084](https://github.com/DataDog/datadog-api-client-typescript/pull/3084)
* Add region_filter_configs and is_global_location_enabled to v2 GCP API [#3070](https://github.com/DataDog/datadog-api-client-typescript/pull/3070)

### Deprecated
* Update docs for Security Finding API endpoints [#3262](https://github.com/DataDog/datadog-api-client-typescript/pull/3262)

### Removed
* Revert - Update specs for AWS account updates and creation for CCM configs [#3239](https://github.com/DataDog/datadog-api-client-typescript/pull/3239)

### Fixed
* remove duplicate sync_enabled field for PATCH Reference Tables request schema [#3033](https://github.com/DataDog/datadog-api-client-typescript/pull/3033)

## 1.50.0/2026-01-08

### Added
* Add new bits_ai usage attribution type to Usage Attribution Public API Documentation [#3217](https://github.com/DataDog/datadog-api-client-typescript/pull/3217)
* Add Product Analytics Server-Side Events API endpoint [#3207](https://github.com/DataDog/datadog-api-client-typescript/pull/3207)
* Update /api/v2/cases endpoint to add custom attributes support [#3203](https://github.com/DataDog/datadog-api-client-typescript/pull/3203)
* Documentation for team notifications API [#3195](https://github.com/DataDog/datadog-api-client-typescript/pull/3195)
* [RQ-7160] Add llm_spans and deprecate llm_observability [#3167](https://github.com/DataDog/datadog-api-client-typescript/pull/3167)
* Add display_name to Observability Pipeline processors [#3163](https://github.com/DataDog/datadog-api-client-typescript/pull/3163)
* Add a new includeDiscovered query parameter to Software Catalog APIs [#3144](https://github.com/DataDog/datadog-api-client-typescript/pull/3144)
* Add routes for managing On-Call user notification rules [#3142](https://github.com/DataDog/datadog-api-client-typescript/pull/3142)
* Add anomaly detection options to security monitoring rules [#3136](https://github.com/DataDog/datadog-api-client-typescript/pull/3136)
* Remove preview/unstable tags from GitHub team sync and connections endpoints [#3131](https://github.com/DataDog/datadog-api-client-typescript/pull/3131)
* Added spec for flex_stored_logs [#3120](https://github.com/DataDog/datadog-api-client-typescript/pull/3120)
* Add documentation for synthetics global variable jsonpatch endpoint [#3045](https://github.com/DataDog/datadog-api-client-typescript/pull/3045)

### Changed
* Remove steps from certain expected synthetics api response [#3215](https://github.com/DataDog/datadog-api-client-typescript/pull/3215)
* Add documentation for GET, POST, PATCH, and DELETE api/v2/incidents/incident_id/attachments endpoints [#3091](https://github.com/DataDog/datadog-api-client-typescript/pull/3091)

## 1.49.0/2025-12-17

### Changed
* Mark Incident Impact Endpoints stable [#3134](https://github.com/DataDog/datadog-api-client-typescript/pull/3134)
* Vulnerability Management - Update ListVulnerabilities endpoint query params and response schema [#3117](https://github.com/DataDog/datadog-api-client-typescript/pull/3117)
* Update specs for AWS account updates and creation for CCM configs [#3103](https://github.com/DataDog/datadog-api-client-typescript/pull/3103)
* add suppression version history [#3056](https://github.com/DataDog/datadog-api-client-typescript/pull/3056)
* Add processors groups to Observability Pipelines [#2972](https://github.com/DataDog/datadog-api-client-typescript/pull/2972)

### Added
* Update security finding triage specs [#3121](https://github.com/DataDog/datadog-api-client-typescript/pull/3121)
* Add routes for managing On-Call user notification channels [#3109](https://github.com/DataDog/datadog-api-client-typescript/pull/3109)
* Add host field to Post an event V2 API [#3105](https://github.com/DataDog/datadog-api-client-typescript/pull/3105)
* Add `GET /api/v2/apm/services` endpoint to public documentation [#3099](https://github.com/DataDog/datadog-api-client-typescript/pull/3099)
* Dashboards - Add semantic_mode support to FormulaAndFunctionMetricQueryDefinition [#3088](https://github.com/DataDog/datadog-api-client-typescript/pull/3088)
* Cloud SIEM - Add instantaneousBaseline feature parameter. [#3082](https://github.com/DataDog/datadog-api-client-typescript/pull/3082)
* Add new fields to usage metering api spec [#3078](https://github.com/DataDog/datadog-api-client-typescript/pull/3078)
* update geomap widget definition about `conditional_format` and `text_formats` and view focus [#3066](https://github.com/DataDog/datadog-api-client-typescript/pull/3066)
* Add new endpoint for listing rules for a gate [#3039](https://github.com/DataDog/datadog-api-client-typescript/pull/3039)

### Removed
* Tag security findings Jira endpoints as unstable [#3095](https://github.com/DataDog/datadog-api-client-typescript/pull/3095)

### Fixed
* Add field attribute to the Workload Protection hash action [#3050](https://github.com/DataDog/datadog-api-client-typescript/pull/3050)

## 1.48.0/2025-12-08

### Added
* On-Call Add positioned schedule policy target [#3058](https://github.com/DataDog/datadog-api-client-typescript/pull/3058)
* Introduced new APIs to manage team hierarchy links [#3041](https://github.com/DataDog/datadog-api-client-typescript/pull/3041)
* Add Row Update Endpoints to Reference Tables API spec [#3021](https://github.com/DataDog/datadog-api-client-typescript/pull/3021)
* Add incident management seats  to spec [#3014](https://github.com/DataDog/datadog-api-client-typescript/pull/3014)
* Support provisioning teams from external sources [#3012](https://github.com/DataDog/datadog-api-client-typescript/pull/3012)
* security_monitoring - Add signalOutput field to ThreatHuntingJobResponseAttributes schema [#3008](https://github.com/DataDog/datadog-api-client-typescript/pull/3008)
* Add filter.scope to Monitor Notification Rules [#3002](https://github.com/DataDog/datadog-api-client-typescript/pull/3002)
* Add Support for Monitor Assets [#2982](https://github.com/DataDog/datadog-api-client-typescript/pull/2982)
* Add api specs for deployment gates [#2906](https://github.com/DataDog/datadog-api-client-typescript/pull/2906)

### Changed
* Add Security Finding Ticketing endpoints [#3047](https://github.com/DataDog/datadog-api-client-typescript/pull/3047)
* Flatten file_metadata response schema to avoid OneOf unmarshaling issues [#3018](https://github.com/DataDog/datadog-api-client-typescript/pull/3018)

### Fixed
* obs_pipelines: make google auth optional [#3029](https://github.com/DataDog/datadog-api-client-typescript/pull/3029)

## 1.47.0/2025-11-14

### Added
* Add suppression tags [#2990](https://github.com/DataDog/datadog-api-client-typescript/pull/2990)
* Add Team Connection API Documentation [#2986](https://github.com/DataDog/datadog-api-client-typescript/pull/2986)
* Add new summary keys for new standalone billing dimensions [#2980](https://github.com/DataDog/datadog-api-client-typescript/pull/2980)
* Add Bits AI Investigations and On-Call to  API specs [#2974](https://github.com/DataDog/datadog-api-client-typescript/pull/2974)
* Add `PreviewCatalogEntities` [#2966](https://github.com/DataDog/datadog-api-client-typescript/pull/2966)
* Sync 'audience_management.yaml' files with backend [#2962](https://github.com/DataDog/datadog-api-client-typescript/pull/2962)
* Dashboards - Add on_call_events datasources [#2961](https://github.com/DataDog/datadog-api-client-typescript/pull/2961)
* 📝 [LOGSAC-1298] Add logs-pipeline type to restriction policy OpenAPI spec [#2949](https://github.com/DataDog/datadog-api-client-typescript/pull/2949)
* Security Monitoring - Update Signal Archive Reasons [#2946](https://github.com/DataDog/datadog-api-client-typescript/pull/2946)
* Add New Serverless Summary Entries to Api Spec [#2916](https://github.com/DataDog/datadog-api-client-typescript/pull/2916)
* Add metric namespace config filters to V2 GCP API [#2914](https://github.com/DataDog/datadog-api-client-typescript/pull/2914)
* Add specs for v2 eventbridge API [#2909](https://github.com/DataDog/datadog-api-client-typescript/pull/2909)
* Add last_login_time to Users v2 API [#2882](https://github.com/DataDog/datadog-api-client-typescript/pull/2882)
* Add Static Analysis Rules Endpoints [#2876](https://github.com/DataDog/datadog-api-client-typescript/pull/2876)

### Deprecated
* [api-spec] Mark PATCH /api/v2/incidents/incident_id/attachments endpoint as deprecated [#2984](https://github.com/DataDog/datadog-api-client-typescript/pull/2984)
* [METEXP-2068] Deprecate api/v1/search Endpoint [#2976](https://github.com/DataDog/datadog-api-client-typescript/pull/2976)

### Changed
* Rename historical job API endpoints to threat hunting [#2941](https://github.com/DataDog/datadog-api-client-typescript/pull/2941)

## 1.46.0/2025-10-27

### Added
* Add endpoints for Software Composition Analysis [#2939](https://github.com/DataDog/datadog-api-client-typescript/pull/2939)
* Add support for `Schema Processor` in `Logs Pipelines` [#2904](https://github.com/DataDog/datadog-api-client-typescript/pull/2904)
* Add new DeleteAssignee endpoint to Error Tracking APIs [#2894](https://github.com/DataDog/datadog-api-client-typescript/pull/2894)
* document agentless GCP scan options CRUD endpoints [#2886](https://github.com/DataDog/datadog-api-client-typescript/pull/2886)
* Document `/api/v2/roles/templates`  [#2865](https://github.com/DataDog/datadog-api-client-typescript/pull/2865)
* Add Reference Tables API spec [#2858](https://github.com/DataDog/datadog-api-client-typescript/pull/2858)
* Add blockedRequestPatterns to synthetics browser test options [#2848](https://github.com/DataDog/datadog-api-client-typescript/pull/2848)
* Add `BulkDeleteDatastoreItems` to Datastore API spec [#2846](https://github.com/DataDog/datadog-api-client-typescript/pull/2846)
* Add some missing Workload Protection agent rule fields [#2844](https://github.com/DataDog/datadog-api-client-typescript/pull/2844)
* Add conditional recipients to notification rule [#2832](https://github.com/DataDog/datadog-api-client-typescript/pull/2832)
* Update ci_app description with max 1 year event run duration restriction [#2762](https://github.com/DataDog/datadog-api-client-typescript/pull/2762)
* Document multiple case-management endpoints [#2637](https://github.com/DataDog/datadog-api-client-typescript/pull/2637)

### Changed
* Include mention to new scanned-assets-metadata endpoint on container images v1 endpoint [#2902](https://github.com/DataDog/datadog-api-client-typescript/pull/2902)
* Include mention to new scanned-assets-metadata endpoint on hosts v1 endpoint [#2900](https://github.com/DataDog/datadog-api-client-typescript/pull/2900)
* security_monitoring - Add indexes to deprecate index in ruleQuery [#2888](https://github.com/DataDog/datadog-api-client-typescript/pull/2888)
* Add support for vulnerability management - Add ListScannedAssetsMetadata new endpoint and update existing ones [#2884](https://github.com/DataDog/datadog-api-client-typescript/pull/2884)
* Update description, operationId and examples for tag pipeline and custom allocation rules [#2878](https://github.com/DataDog/datadog-api-client-typescript/pull/2878)

### Fixed
* Update the summary name for get a tag pipeline ruleset. [#2896](https://github.com/DataDog/datadog-api-client-typescript/pull/2896)

## 1.45.0/2025-10-01

### Security
* Update minimum required version of form-data [#2852](https://github.com/DataDog/datadog-api-client-typescript/pull/2852)

### Added
* Add AzureScanOptions to agentless scanning API [#2838](https://github.com/DataDog/datadog-api-client-typescript/pull/2838)
* Documenting the new Flaky Test Management API endpoint for public beta [#2788](https://github.com/DataDog/datadog-api-client-typescript/pull/2788)

## 1.44.0/2025-09-30

### Added
* Add API Key ID to rum application response [#2836](https://github.com/DataDog/datadog-api-client-typescript/pull/2836)
* Add suppression list query string parameter [#2834](https://github.com/DataDog/datadog-api-client-typescript/pull/2834)
* Add datastore trigger to workflows public API  [#2828](https://github.com/DataDog/datadog-api-client-typescript/pull/2828)
* Add Google PubSub destination to the Observability Pipelines API [#2810](https://github.com/DataDog/datadog-api-client-typescript/pull/2810)
* Add API spec for AWS Integrations standard and resource collection IAM permissions [#2805](https://github.com/DataDog/datadog-api-client-typescript/pull/2805)
* Publish new incident impact APIs [#2797](https://github.com/DataDog/datadog-api-client-typescript/pull/2797)
* Add product analytics to FormulaAndFunctionEventsDataSource [#2795](https://github.com/DataDog/datadog-api-client-typescript/pull/2795)
* Add sequence detection to security monitoring rules [#2790](https://github.com/DataDog/datadog-api-client-typescript/pull/2790)
* Add Public Delete Dora Events Endpoints [#2757](https://github.com/DataDog/datadog-api-client-typescript/pull/2757)

### Fixed
* Remove any references to synthetics test suites [#2818](https://github.com/DataDog/datadog-api-client-typescript/pull/2818)

### Changed
* Add tag pipeline, custom allocation rule and get cloud account by id for AWS/Azure/GCP configs APIs [#2786](https://github.com/DataDog/datadog-api-client-typescript/pull/2786)

## 1.43.0/2025-09-15

### Added
* Add Query Parameters to ListOrgConnections Endpoint [#2784](https://github.com/DataDog/datadog-api-client-typescript/pull/2784)
* Add Incident Notification Rules Public Spec [#2772](https://github.com/DataDog/datadog-api-client-typescript/pull/2772)
* Update v1 and v2 GCP API specs to support `monitored_resource_configs` [#2769](https://github.com/DataDog/datadog-api-client-typescript/pull/2769)
* Add action datastore API [#2731](https://github.com/DataDog/datadog-api-client-typescript/pull/2731)
* Security Monitoring - Make hasOptionalGroupByFields updatable [#2639](https://github.com/DataDog/datadog-api-client-typescript/pull/2639)

### Deprecated
* Promote unstable aws v2 APIs and deprecate v1 [#2767](https://github.com/DataDog/datadog-api-client-typescript/pull/2767)

### Changed
* Allow to send batches of events in pipelines API [#2737](https://github.com/DataDog/datadog-api-client-typescript/pull/2737)

## 1.42.0/2025-09-09

### Added
* Add Incident Notification Template Public Docs [#2760](https://github.com/DataDog/datadog-api-client-typescript/pull/2760)
* Add Cross Org API to Open API specs [#2759](https://github.com/DataDog/datadog-api-client-typescript/pull/2759)
* Update Get All Notification Rules API docs to include pagination, sorting, and filtering params [#2752](https://github.com/DataDog/datadog-api-client-typescript/pull/2752)
* Add readonly ID of synthetics test steps [#2748](https://github.com/DataDog/datadog-api-client-typescript/pull/2748)
* Create Cloud SIEM histsignals endpoints [#2746](https://github.com/DataDog/datadog-api-client-typescript/pull/2746)
* Security Monitoring - Validation Endpoint for Suppressions [#2741](https://github.com/DataDog/datadog-api-client-typescript/pull/2741)
* Security Monitoring - Related Suppressions for a Rule [#2734](https://github.com/DataDog/datadog-api-client-typescript/pull/2734)
* Extend Widget time schema with support for hide_incomplete_cost_data [#2708](https://github.com/DataDog/datadog-api-client-typescript/pull/2708)
* Add SDS rule `should_save_match` field [#2704](https://github.com/DataDog/datadog-api-client-typescript/pull/2704)
* Add spec for Agentless GetAwsScanOptions [#2697](https://github.com/DataDog/datadog-api-client-typescript/pull/2697)
* Add Cross Org API to Open API specs [#2693](https://github.com/DataDog/datadog-api-client-typescript/pull/2693)
* Add DNAP Spark Pod Autosizing service to API client [#2686](https://github.com/DataDog/datadog-api-client-typescript/pull/2686)
* Add version parameter to synthetic test trigger ci endpoint [#2684](https://github.com/DataDog/datadog-api-client-typescript/pull/2684)
* Document Error Tracking public APIs [#2680](https://github.com/DataDog/datadog-api-client-typescript/pull/2680)
* Add docs for 404 not found error in cost-onboarding-api [#2668](https://github.com/DataDog/datadog-api-client-typescript/pull/2668)
* Adds async Scorecard outcomes batch update endpoint [#2646](https://github.com/DataDog/datadog-api-client-typescript/pull/2646)

### Fixed
* Security Monitoring - Fix payload of Validation Endpoint for Suppressions [#2750](https://github.com/DataDog/datadog-api-client-typescript/pull/2750)
* [CCA-938][CCC-883] Audit existing CCM endpoints in OpenAPI spec [#2659](https://github.com/DataDog/datadog-api-client-typescript/pull/2659)
* Add enum Dataset type to Dataset API spec [#2655](https://github.com/DataDog/datadog-api-client-typescript/pull/2655)

### Changed
* Update public cost permissions [#2702](https://github.com/DataDog/datadog-api-client-typescript/pull/2702)
* Add Product Scales support to RUM v2 Applications API [#2664](https://github.com/DataDog/datadog-api-client-typescript/pull/2664)

## 1.41.0/2025-08-12

### Added
* Add Flex_Logs_Compute_XL to API Spec [#2619](https://github.com/DataDog/datadog-api-client-typescript/pull/2619)
* Support Host and IaC finding types in security notifications  [#2617](https://github.com/DataDog/datadog-api-client-typescript/pull/2617)
* New keys for summary public endpoint for Event Management Correlation product [#2609](https://github.com/DataDog/datadog-api-client-typescript/pull/2609)
* Add log autosubscription tag filters config to aws v2 API [#2601](https://github.com/DataDog/datadog-api-client-typescript/pull/2601)
* Extended List Findings API to expose resource related Private IP Addresses to details [#2586](https://github.com/DataDog/datadog-api-client-typescript/pull/2586)
* update metrics.yaml for ListMetricAssets and include Dashboard info [#2576](https://github.com/DataDog/datadog-api-client-typescript/pull/2576)
* Support Cloud SIEM scheduled rules in API client [#2568](https://github.com/DataDog/datadog-api-client-typescript/pull/2568)
* Uncomment edit dataset block, add dataset limitations into endpoint descriptions  [#2564](https://github.com/DataDog/datadog-api-client-typescript/pull/2564)
* Add `text` field in synthetics search endpoint [#2562](https://github.com/DataDog/datadog-api-client-typescript/pull/2562)
* Adding all action connection types to public API [#2560](https://github.com/DataDog/datadog-api-client-typescript/pull/2560)
* Document case management attributes endpoints [#2552](https://github.com/DataDog/datadog-api-client-typescript/pull/2552)
* add AP2 endpoint for On-Call Paging [#2543](https://github.com/DataDog/datadog-api-client-typescript/pull/2543)
* Flag IP case action [#2539](https://github.com/DataDog/datadog-api-client-typescript/pull/2539)
* Add DNS specs for Cloud Network Monitoring API [#2535](https://github.com/DataDog/datadog-api-client-typescript/pull/2535)
* Adding Datadog Connection to Connection API [#2522](https://github.com/DataDog/datadog-api-client-typescript/pull/2522)

### Fixed
* Split Dataset into separate request and response objects, mark unstable [#2584](https://github.com/DataDog/datadog-api-client-typescript/pull/2584)
* Disables some tests to avoid fails as the service is disabled [#2574](https://github.com/DataDog/datadog-api-client-typescript/pull/2574)
* OP make 'support_rules' field in parse_grok processor optional [#2546](https://github.com/DataDog/datadog-api-client-typescript/pull/2546)

### Deprecated
* Deprecate signals triage v1 endpoints [#2578](https://github.com/DataDog/datadog-api-client-typescript/pull/2578)

## 1.40.0/2025-07-14

### Added
* Add Datasets API to Open API Spec  [#2492](https://github.com/DataDog/datadog-api-client-typescript/pull/2492)
* Add support for vulnerability management - GetSBOMsList new endpoint and update existing ones [#2491](https://github.com/DataDog/datadog-api-client-typescript/pull/2491)
* Add spreadsheet to restriction_policy specs [#2478](https://github.com/DataDog/datadog-api-client-typescript/pull/2478)
* Adds missing /api/v1/synthetics/tests/search spec [#2463](https://github.com/DataDog/datadog-api-client-typescript/pull/2463)
* Add API spec for AWS Integrations IAM permissions [#2451](https://github.com/DataDog/datadog-api-client-typescript/pull/2451)
* New keys added for multiple products [#2448](https://github.com/DataDog/datadog-api-client-typescript/pull/2448)
* Add extractFromEmailBody step for synthetics browser test [#2442](https://github.com/DataDog/datadog-api-client-typescript/pull/2442)
* Add support for `Array Processor` in `Logs Pipelines` [#2438](https://github.com/DataDog/datadog-api-client-typescript/pull/2438)
* Document Cloud Cost Management GCP endpoints publicly [#2318](https://github.com/DataDog/datadog-api-client-typescript/pull/2318)

### Changed
* Update template variable schemas with type field in dashboards and shared dashboards endpoints for group by template variables [#2440](https://github.com/DataDog/datadog-api-client-typescript/pull/2440)

## 1.39.0/2025-06-30

### Fixed
* Synthetics mobile test `message` field is now required [#2436](https://github.com/DataDog/datadog-api-client-typescript/pull/2436)
* Make dns port be string and number [#2403](https://github.com/DataDog/datadog-api-client-typescript/pull/2403)

### Security
* Remove caseIndex from historical jobs api spec [#2434](https://github.com/DataDog/datadog-api-client-typescript/pull/2434)

### Changed
* Update events intake specs for v2 Events post endpoint [#2424](https://github.com/DataDog/datadog-api-client-typescript/pull/2424)

### Added
* Update Incident API specs to include `is_test` in `POST /incidents` and incidents response [#2422](https://github.com/DataDog/datadog-api-client-typescript/pull/2422)
* Add App Key Registration API  [#2411](https://github.com/DataDog/datadog-api-client-typescript/pull/2411)
* Add Monitor Template API [#2269](https://github.com/DataDog/datadog-api-client-typescript/pull/2269)

### Deprecated
* Deprecate SLO metadata fields in api spec [#2324](https://github.com/DataDog/datadog-api-client-typescript/pull/2324)

## 1.38.0/2025-06-24

### Fixed
* Fix basic auth requirements [#2397](https://github.com/DataDog/datadog-api-client-typescript/pull/2397)

### Added
* Microsoft Sentinel Public API support [#2392](https://github.com/DataDog/datadog-api-client-typescript/pull/2392)
* Add the AP2 datacenter. [#2384](https://github.com/DataDog/datadog-api-client-typescript/pull/2384)
* Add App Key Registration API [#2338](https://github.com/DataDog/datadog-api-client-typescript/pull/2338)

## 1.37.0/2025-06-23

### Fixed
* Fix basic auth requirements [#2397](https://github.com/DataDog/datadog-api-client-typescript/pull/2397)
* Add support for the api_security detection rule type [#2378](https://github.com/DataDog/datadog-api-client-typescript/pull/2378)

### Added
* Microsoft Sentinel Public API support [#2392](https://github.com/DataDog/datadog-api-client-typescript/pull/2392)
* Add custom fields to Rule update/validate API public documentation. [#2358](https://github.com/DataDog/datadog-api-client-typescript/pull/2358)
* Add hash field to actions in CWS agent rules [#2351](https://github.com/DataDog/datadog-api-client-typescript/pull/2351)
* Add App Key Registration API [#2338](https://github.com/DataDog/datadog-api-client-typescript/pull/2338)
* SDCD-1142: adding `custom_tags` optional attribute to DORA API spec [#2319](https://github.com/DataDog/datadog-api-client-typescript/pull/2319)
* Add sampling fields to SDS spec [#2312](https://github.com/DataDog/datadog-api-client-typescript/pull/2312)
* Add API spec for team hierarchy APIs [#2266](https://github.com/DataDog/datadog-api-client-typescript/pull/2266)

### Changed
* Update events intake specs for v2 Events post endpoint [#2341](https://github.com/DataDog/datadog-api-client-typescript/pull/2341)

## 1.36.0/2025-06-16

### Changed
* Add billing read permission [#2335](https://github.com/DataDog/datadog-api-client-typescript/pull/2335)
* Update DORA endpoints [#2279](https://github.com/DataDog/datadog-api-client-typescript/pull/2279)

### Added
* Add `form` field for `multipart/form-data` HTTP API tests [#2320](https://github.com/DataDog/datadog-api-client-typescript/pull/2320)
* Add new endpoint to upsert/list/delete custom kinds [#2311](https://github.com/DataDog/datadog-api-client-typescript/pull/2311)
* Add spec for team on-call endpoint [#2308](https://github.com/DataDog/datadog-api-client-typescript/pull/2308)
* Add support for all subtypes in multistep steps [#2259](https://github.com/DataDog/datadog-api-client-typescript/pull/2259)
* Added new optional field definition to include more detail in findings for '/api/v2/posture_management/findings'  [#2245](https://github.com/DataDog/datadog-api-client-typescript/pull/2245)
* Exposing set action on Terraform V2 [#2244](https://github.com/DataDog/datadog-api-client-typescript/pull/2244)
* Add monitor draft status field [#2243](https://github.com/DataDog/datadog-api-client-typescript/pull/2243)
* Add rum application to restriction policy [#2105](https://github.com/DataDog/datadog-api-client-typescript/pull/2105)

### Fixed
* Fix tags with special characters [#2315](https://github.com/DataDog/datadog-api-client-typescript/pull/2315)

## 1.35.0/2025-05-28

### Fixed
* add `include` parameter to On-Call team rules test [#2270](https://github.com/DataDog/datadog-api-client-typescript/pull/2270)
* fix On-Call spec [#2262](https://github.com/DataDog/datadog-api-client-typescript/pull/2262)
* Fix incorrect pattern for url [#2223](https://github.com/DataDog/datadog-api-client-typescript/pull/2223)

### Added
* Add support for Datadog Events as a data source for rules [#2267](https://github.com/DataDog/datadog-api-client-typescript/pull/2267)
* Add public APIs to search DORA events [#2263](https://github.com/DataDog/datadog-api-client-typescript/pull/2263)
* Adding endpoints to manage Resource Evaluation Filters [#2236](https://github.com/DataDog/datadog-api-client-typescript/pull/2236)
* Add Sev0 as a supported incident severity [#2225](https://github.com/DataDog/datadog-api-client-typescript/pull/2225)
* Share timerestriction object [#2222](https://github.com/DataDog/datadog-api-client-typescript/pull/2222)
* add On-Call Paging spec [#2216](https://github.com/DataDog/datadog-api-client-typescript/pull/2216)

## 1.34.1 / 2025-04-14

### Fixed
* Change `type` to enum to discriminate included items in the response of `ListCatalogEntity` by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2111
* Deprecate options from logs aggregate API public spec by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2120
* change a category in enum for datadog_appsec_waf_custom_rule by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2113
### Added
* Add datasource to job definition for security monitoring  by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2106
* Include new rum types in Usage_metering Yaml by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2109
* Adding new UT apm_error_events keys in summary endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2103
* Add more triggers for workflow automation by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2114
* Add specs for Cloud Network Monitoring API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2124
* Add more Security Monitoring Data Source enum values by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2119
* Add componentOf field to Service, Queue, and Datastore V3 Software Catalog definitions by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2122
* Add 'mute_buttons' argument to slack channel definition by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2126
* Add Observability Pipelines API  by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2125
* add rum slo bugfix by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2138
* Add trace_rate support to APM retention filter APIs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2143
* Update NDM GetInterfaces documentation to add ip_addresses attribute by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2142
* Add assertRequests browser step type by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2147
* Add user behavior case actions in API spec by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2146
### Changed
* Remove OpenAPI enum enforcement of Service Definition v2dot2 type field from service definition endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2107
* Add on-call schedules endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2129


**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.33.1...v1.34.1

## 1.33.1 / 2025-03-11

### Changed
* Remove meta from RUM retention filters APIs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2098


**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.33.0...v1.33.1

## 1.33.0 / 2025-03-11

### Fixed
* Remove `javascript` browser variable type by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2043
* Additional rules to inject openapi type by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2063
* Fix `ListCatalogEntity` pagination endpoint to use correct offset value by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2082
* [generator] fix import references by @nizox in https://github.com/DataDog/datadog-api-client-typescript/pull/2081
### Added
* add new related_assets filter query parameter to the get a list of metrics V2 API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2009
* Add actions and groupSignalsBy field in detection rules API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2045
* Add Workflows CRUD Public API Endpoints by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2035
* Add endpoint to retrieve Security Monitoring rule version history by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2015
* Adds override_existing_configurations and include_actively_queried_configurations to bulk tag config endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2054
* Add `number_format` to each formula in widget by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2056
* Add `trend` support for `cell_display_mode` by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2053
* Add support for span id remapper in logs pipelines processors by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2064
* Add evaluation_window and keep_alive for Security monitoring rule by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2065
* Add `extractedValuesFromScript` to multistep API tests by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2069
* Update timezone for cumulative window by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2068
* Document Agentless AWS scan options routes by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2077
* Create types for app builder queries explicitly, remove experimental flag by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2047
* Document Agentless AWS on demand routes by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2083
* Add quality_issues to monitor schema on monitor search API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2085
* Introduce public v2 endpoints for Application Security by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2070
* Add delete log index to public API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2084
* Add v2 endpoints for RUM retention filters. by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2079
* Added storage class information to the S3 archive destination by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2091
### Changed
* Revert GetSBOM to `x-unstable` by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2048
* Update documentation with account filtering info for aws_cur_config endpoints by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2059
* Update sharing APIs to match server by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2067
* Update Vulnerabilities endpoints documentation by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2071
### Deprecated
* Deprecate API management endpoints by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2058

## New Contributors
* @nizox made their first contribution in https://github.com/DataDog/datadog-api-client-typescript/pull/2081

**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.32.0...v1.33.0

## 1.32.0 / 2025-02-05

### Fixed
* Refactor fetch handling to avoid illegal invocation errors by @skarimo in https://github.com/DataDog/datadog-api-client-typescript/pull/1990
* Modify owner properties to be a string by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2036
### Added
* Add UT breakdown for fargate_container_profiler billing dimension by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1964
* Add synthetics browser step public_id field by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1837
* Add support for vulnerability management  by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1965
* add start_date to suppression APIs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1929
* Add CSM Coverage Analysis API specs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1970
* Add allow_self_lockout to documentation by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1979
* Ephemeral Infra_host new keys in summary endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1981
* Update app builder API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1974
* Add meta and source fields to JSONAPIErrorItem by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1973
* Add CSM Agentless Read Endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1971
* Update rum doc to include new usage types by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1984
* add cost monitor type to API Spec by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1996
* Add Action Connection API for Workflow Automation by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1982
* Add `type` in Data Deletion API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2001
* Add a cost monitor example by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2007
* Add `provider_name` attribute to pipelines API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1986
* Add support for vulnerability management - GetSBOM new endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2006
* Remove preview status for GetBillingDimensionMapping endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2014
* Add encryption field to logs archive destination by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2012
* Add tags and description to logs pipelines by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2018
* Publish security notification rules API endpoints by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2010
* Publish app builder API documentation by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1988
* update public document with configuration event type by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2026
* Add support for Entity kind API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2031
* Rename `embeddedQueries` attribute to `queries` in app builder api by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2032
### Changed
* Fix specification for Azure metric filtering by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1968
* Change allow_self_lockout from string to bool by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1983
* remove flag Beta for cost-by-tag endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2023
* Added Support for Workflow Webhooks Public API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2027
* Vulnerabilities endpoints GA - Remove `x-unstable` by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/2033


**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.31.0...v1.32.0

## 1.31.0 / 2024-12-17

### Added
* Adds accepted reasons for archiving signal by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1817
* Add usage type breakdown for error tracking billing dimension by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1897
* Add Historical Job endpoints to Datadog API spec by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1896
* Add new keys for CWS Fargate Task in summary usage and usage attribution endpoints by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1901
* Add missing measures for SLOs data source by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1902
* Create AWS Integrations v2 API spec by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1642
* Add step_functions as valid enum for v1 AWS tag filter spec by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1908
* Fix authz scope descriptions by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1919
* Updated OpenAPI logs_pattern_query to support Patterns for any attribute by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1918
* Add API specification for events intake v2 by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1860
* Data Deletion Endpoints Documentation by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1904
* Add `exitIfSucceed` to multistep API tests by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1947
* Security Monitoring Rule - Add the updatedAt field in the SecurityMonitoringStandardRuleResponse by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1921
* add docs for pagination in /api/v2/metrics endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1829
* Add daily as a valid enum for SLOReportInterval by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1957
* Add new product Code Security host for summary endpoint and UA endpoints by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1923
* Add CSM Agents Read Endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1955
* Add app builder API spec by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1949
### Changed
* Fix spelling error for bindings by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1898
* Revert the earlier spelling change by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1903
* Remove mobile device ids and make all device ids simple string by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1914
* Remove support for `namespace_filters.include/exclude_all` in v2 AWS Integrations API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1917
* Add running pipelines on custom pipelines API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1911
### Removed
* Remove unnecessary field in list stream column config by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1958
### Deprecated
* Remove `/api/v2/cost/enabled` by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1943

## New Contributors
* @bthuilot made their first contribution in https://github.com/DataDog/datadog-api-client-typescript/pull/1952

**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.30.0...v1.31.0

## 1.30.0 / 2024-11-07

### Fixed
* Fix Toplist widget's stacked display style - remove legend as required field by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1838
* Remove user fields that are unsupported by the Incidents API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1850
* Fix Synthetics batch status by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1891
### Added
* Add MSTeams integration metadata info by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1852
* Add `code_analysis_sa_committers_hwm` and `code_analysis_sca_committers_hwm` to UsageMetering by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1853
* Update GCP API Spec to support `is_resource_change_collection_enabled` by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1856
* Add vulnerability type to Findings API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1855
* Update Documentation for Data Stream Monitoring by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1862
* Add LLM Observability to ListStreamSource by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1861
* Add synthetics stepDetail.allowFailure and stepDetail.failure by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1871
* Integrate incident types into Incidents API documentation by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1854
* Add `use_recommended_keywords` attribute to sensitive data scanner rule spec by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1881
* Add domain allowlist endpoints by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1878
* Add v2 endpoints for RUM custom metrics. by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1877
* Documentation for beta /v2/usage/billing_dimension_mapping by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1806
* Add `alwaysExecute` and `exitIfSucceed` to Synthetics steps by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1892
* Add metric_namespace_configs to GCP v2 API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1894
### Changed
* Edit Naming for v2 Microsoft Teams Integration Endpoints by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1851
* Change the mobile device ids from enum to string by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1849
* Mark Cost Attribution end_month parameter as not required by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1834
* Allow for any type for additionalProperties in HTTPLogItem by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1870
* Make some amendments to the new mobiles schema by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1869
* Make value be oneOf number or string by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1882
* Add examples for resources for Cloudflare by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1876
### Removed
* Remove deprecated estimated usage types for usage attribution by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1874
### Deprecated
* Deprecate two sds metadata fields by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1868
* Delete `api/v2/cost/aws_related_accounts` from spec by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1883
* Deprecate `api/v2/cost/enabled` by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1885


**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.29.0...v1.30.0

## 1.29.0 / 2024-10-02

### Fixed
* change schema used in FastlyServicesResponse by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1828
### Added
* Add new synthetics HTTP javascript assertion by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1744
* Dashboards - Toplist widget style - Add palette by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1802
* Allow Table Widget requests to specify text replace formatting in dashboards by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1803
* Add documentation for Data Jobs Monitoring summary keys by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1808
* Update estimate docs with realtime changes by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1832
* Ensure clients can handle empty oneOf objects by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1830
* Add referenceTables field to security monitoring endpoints by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1825
* Add UA documentation for new DJM usage_type by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1826
* Add v2 endpoints for MS Teams Integration by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1835
* Add schema for mobile test by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1818
* Add Synthetics endpoint to fetch uptimes in API spec by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1792
### Changed
* Split the synthetics request port field into a oneOf by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1811
* Remove unused field `color` in `TeamUpdateAttributes` by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1809
* Powerpack add support for prefix and available values by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1819
* Update v2 metrics list endpoint filter by metric type to use metric type category by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1833
### Security
* Bump micromatch from 4.0.5 to 4.0.8 by @dependabot in https://github.com/DataDog/datadog-api-client-typescript/pull/1795
* Bump express from 4.18.2 to 4.21.0 by @dependabot in https://github.com/DataDog/datadog-api-client-typescript/pull/1815

## New Contributors
* @segevfiner made their first contribution in https://github.com/DataDog/datadog-api-client-typescript/pull/1786

**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.28.0...v1.29.0

## 1.28.0 / 2024-09-04

### Fixed
* Handle `additionalProperties` set to false by @skarimo in https://github.com/DataDog/datadog-api-client-typescript/pull/1763
* Add `is_totp` and `is_fido` to Synthetic global variables by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1728
### Added
* Add `api_key` and `name` to `CloudflareAccountResponseAttributes`. by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1758
* Add `api_key` and `name` to `FastlyAccountUpdateRequestAttributes`. by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1759
* Add `opsgenie_api_key` to `OpsgenieServiceResponseAttributes`. by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1760
* Add `category` and `remote_config_read_enabled` to `APIKeyCreateAttributes`, and add `LeakedKey`. by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1761
* Allow 4 group-bys for pattern viz by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1768
* add url attribute to metrics assets v2 api by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1770
* Add editable field to suppression rule by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1673
* Add `num_flex_logs_retention_days` field to logs_indexes api spec by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1771
* Software catalog openapi spec by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1778
### Changed
* allow variables in port by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1753
* Fix VFTs and extracted local variables enum types by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1731
* Changed Widget time schema to add support for new fixed_span and live_span object by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1749
### Deprecated
* mark groupby_simple_monitor as deprecated by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1789


**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.27.0...v1.28.0

## 1.27.0 / 2024-08-12

### Fixed
* fix monitor enum by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1698
* dashboards add support for time-slice SLOs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1699
* Make modified by field nullable for get all API keys by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1704
* Add `409 Conflict` to `CreateGlobalVariable` by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1712
### Added
* Add network performance monitor type to API spec by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1674
* Document `force_delete_dependencies` for synthetics test deletion by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1668
* Support metric filtering in integration azure GET, PUT APIs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1680
* add enableProfiling and enableSecurityTesting options by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1690
* Add convert rule JSON to terraform to Datadog API Spec. by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1665
* add changes for datadog partner program to estimated cost and billable usage APIs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1670
* Add type as a required field for the different basic auth types by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1682
* Adding Network Device Monitoring API Documentation by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1676
* Security Monitoring - Support anomaly threshold detection method by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1695
* update hourly usage API docs for partner program by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1706
* Add resource_type query param to authn mapping spec by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1641
* Add rum stream to API definition by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1713
* Support `incident_analytics` enum in dashboard widget `FormulaAndFunctionEventsDataSource` data sources by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1719
* update usage summary API docs for partner program by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1717
* update historical_cost and projected_cost for partner program by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1708
* Add custom cost endpoints to public API documentation by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1720
* Update documentation for Cloud SIEM Analyzed Logs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1722
* Update documentation for App Sec SCA by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1710
* Add trigger API documentation for workflow automation by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1687
* Add PUT endpoint to scorecards APIs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1732
* Documentation for new device tags endpoints by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1724
* Update documentation for Flex Logs Starter by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1742
### Changed
* add mfa_enabled field and change created_at type to datetime by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1743
### Deprecated
* Deprecate `ListAWSRelatedAccounts` by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1711

## New Contributors
* @jack-edmonds-dd made their first contribution in https://github.com/DataDog/datadog-api-client-typescript/pull/1684
* @amaskara-dd made their first contribution in https://github.com/DataDog/datadog-api-client-typescript/pull/1703

**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.26.0...v1.27.0

## 1.26.0 / 2024-07-01

### Fixed
* Security Monitoring - Define specific payload for rule validation/testing by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1639
* Remove the maximum limitation for the synthetics renotify_interval monitor option by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1643
* Add bodyHash as a synthetics assertion type. by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1644
* Add missing attributes envelope in ListAPIs response by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1654
### Added
* Allow the usage of the filters field when creating an agent rule by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1619
* Add tileDef sort attribute by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1621
* Add Security Monitoring rule test endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1634
* Add originalFileName field to the SyntheticsTestRequestBodyFile definition by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1640
* Add support for API management ListAPIs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1648
* Add elementsOperator to json path assertion for synthetic HTTP tests by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1660
* Add /api/v2/org_configs specs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1659
* Update docs for RU Rollout New and Deprecated Keys planned for Oct 1st by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1672
* Allow custom `fetch` function to be provided by @iammminzzy in https://github.com/DataDog/datadog-api-client-typescript/pull/1646
* Add option for wait step in multistep api tests by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1671
* add cross org uuids to timeseries query by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1664
### Changed
* Monitor priority can have custom ranges and be null by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1669

## New Contributors
* @iammminzzy made their first contribution in https://github.com/DataDog/datadog-api-client-typescript/pull/1646

**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.25.0...v1.26.0

## 1.25.0 / 2024-05-21

### Fixed
* fix case search documentation by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1598
### Added
* Add support variablesFromScript in Synthetics API test by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1600
* Add JSONSchema assertion support to API and multistep tests by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1576
* add 1 day logs to usage api docs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1604
* Update UserTeamIncluded to include teams by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1609
* Security Monitoring - Make Default Tags available in the response by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1618
* Add flex logs storage tier by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1620
### [**Breaking**] Changed
* Rename the Cloud Workload Security tag to CSM Threats by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1608


**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.24.0...v1.25.0

## 1.24.0 / 2024-04-11

### Fixed
* Update Cleanup script to use GCP STS endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1556
* Add include data to get team memberships response by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1542
### Added
* Add `ci-pipeline-fingerprints` field in v2.2 by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1562
* Add validation endpoint for Security Monitoring Rules by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1581
* Add UA documentation for online_archive and incident_management by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1585
* Mark `unit` as nullable by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1587
* Add query_interval_seconds to time-slice SLO condition parameters by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1589
* Support providing files for the file upload feature when creating a Synthetic API test by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1588
* Adding SLO Reporting API Documentation by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1558
* Security Monitoring Suppression - Add data_exclusion_query field by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1593
* aws api adding extended and deprecating old resource collection field by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1591
### Changed
* Add Team relationship to AuthNMappings by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1517
### Deprecated
* Remove deprecated /api/v1/usage/attribution by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1571
* Deprecate legacy hourly usage metering endpoints by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1567

## New Contributors
* @tim-chaplin-dd made their first contribution in https://github.com/DataDog/datadog-api-client-typescript/pull/1578

**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.23.0...v1.24.0

## 1.23.0 / 2024-03-13

### Fixed
* Downgrade noisy deserialization error log to debug by @skarimo in https://github.com/DataDog/datadog-api-client-typescript/pull/1515
* Move under common tag Case Management by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1520
* Include user data with team membership resource by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1516
* Apply static analysis changes by @skarimo in https://github.com/DataDog/datadog-api-client-typescript/pull/1488
* Disable additionalProperties for Downtime Schedule UpdateRequest oneOfs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1525
* Fix ListServiceDefinitions pagination information by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1550
### Added
* Case Management Public API documentation by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1499
* Make grpc steps available for synthetics api multisteps tests by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1519
* Add cloud run filter to GCP v1 and v2 spec by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1496
* add ASM serverless to usage metering API docs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1529
* Add new products to usage API docs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1534
* Implement additionalProperties on all models by default by @nkzou in https://github.com/DataDog/datadog-api-client-typescript/pull/1532
* Adds support for `ListMetricAssets` endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1531
* Add support for new CRUD agent rules endpoints by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1545
* Add documentation for workflow usage attribution by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1551
* Add Custom Destinations Public API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1555
### Changed
* Update spec for DORA Metrics Incident endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1518
### Deprecated
* Deprecate the pattern property for SDS Standard Pattern Attributes by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1546
* Deprecate Incident Services endpoints by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1557

## New Contributors
* @antonio-ramadas-dd made their first contribution in https://github.com/DataDog/datadog-api-client-typescript/pull/1554

**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.22.0...v1.23.0

## 1.22.0 / 2024-02-06

### Fixed
* Add test support for file parameters by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1491
* Security Monitoring Suppressions - Make expiration date nullable in update payload by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1500
### Added
* Security Monitoring - Add API support for suppression rules by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1484
* Document support for BYDAY in SLO corrections by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1492
* Add missing optional field env in DORA API endpoints by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1493
* Add compressedProtoFile field to SyntheticsTestRequest by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1490
* Add daily limit reset options to logs indexes api by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1494
* Add support for API management API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1489
* Add pagination helper for team memberships by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1502
* Increase limit on allowed number of graphs in split graph widget by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1507
### Deprecated
* Mark dashboard 'is_read_only' and 'restricted_roles' properties as deprecated by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1476


**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.21.0...v1.22.0

## 1.21.0 / 2024-01-10

### Fixed
* Bump get-func-name from 2.0.0 to 2.0.2 by @dependabot in https://github.com/DataDog/datadog-api-client-typescript/pull/1351
* Bump @babel/traverse from 7.22.5 to 7.23.2 by @dependabot in https://github.com/DataDog/datadog-api-client-typescript/pull/1379
### Added
* Add priority field to SDS rule and standard-pattern by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1452
* Document new `resource_collection` and `is_security_command_center_enabled` fields in GCP APIs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1453
* Add SAML attributes by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1445
* Security Monitoring - Support custom third party rules by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1470
* Add public API support for time-slice SLOs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1462
* Add included_keyword_configuration field to SDS rule by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1473
* Update Documentation for APM DevSecOps by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1474
### Changed
* Mark v1 downtime endpoints as deprecated by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1467
* Adding Cloud Cost Management API Documentation by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1336
* Add support for Cloudflare API `zone` and `resource` fields by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1472


**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.20.0...v1.21.0

## 1.20.0 / 2023-12-12

### Fixed
* Fix Powerpack schema by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1402
### Added
* Add support for projected-cost endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1386
* Document missing incident fields by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1406
* Add active billing dimensions to usage metering by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1425
* Add Cost Attribution To Usage Metering Public Beta Documentation by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1410
* Update spec to include new DORA API endpoints by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1424
* Add support to patch Synthetics test with partial data using JSON Patch by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1418
* Document new api/app key schemas by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1405
* Document new field `filters` for `CloudWorkloadSecurityAgentRule` by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1426
* Live and historical custom timeseries docs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1416
* Add week_to_date and month_to_date to widget livespan by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1419
* Document `included_keywords` in `ListStandardPatterns` response by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1429
* Document fields `remote_config_read_enabled` and `category` by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1427
* Update Azure Spec to include Resource Collection by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1434
* Allow creation of Application Security detection rules from the v2 API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1436
* Add Okta Integration APIs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1417
* Remove unstable flag for Events v2 api by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1441


**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.19.0...v1.20.0

## 1.19.0 / 2023-11-15

### Fixed
* Remove notify_no_data default by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1383
* Fix SecurityMonitoringSignalAttribute field name by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1391
* Fix typo in service definition field by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1404
### Added
* Update documentation for Cloud SIEM by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1374
* Add containers API spec by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1375
* Add serverless apm to usage attribution api by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1381
* Document missing parameters by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1339
* Powerpack Live Span Support by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1389
* Add Amazon EventBridge endpoints to AWS Integration API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1376
* Add Container App filters to Azure API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1359
* Add UUID format support  by @HantingZhang2 in https://github.com/DataDog/datadog-api-client-typescript/pull/1388
* Add new UA products to usage metering docs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1393
* Add scorecards endpoints  by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1398
* Document top list widget style by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1384
* Add optional group-bys support to security signals by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1399
### Changed
* Add Beta Banner to Send Pipeline Events Endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1390
* Remove endpoint for mute or unmute a finding and add support for bulk mute findings endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1385


**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.18.0...v1.19.0

## 1.18.0 / 2023-10-16

### Fixed
* Fix schema for query scalar API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1328
* Remove the application key from CreateCIAppPipelineEvent endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1338
* Document 403 on team endpoints by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1347
* Powerpack improve group_widget object by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1360
* Remove escalation message default by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1372
### Added
* Add split graph widget to dashboard schema  by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1304
* Update public docs for CSM Enterprise and CSPM by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1325
* Add serverless apps to usage and usage attribution by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1344
* Add Network Device Monitoring Netflow to usage by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1354
* Add Powerpacks endpoints to public api spec by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1326
* Add account-tags to GCP Service Account Attributes by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1337
* Add powerpack widget to dashboard schema by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1355
* Add custom schedule to monitor scheduling options by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1340
* Service Catalog support service definition schema v2.2 by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1364
* Powerpack pagination and test fixes by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1368
* Add support for container images endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1366
* Add global IP ranges to spec by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1034
### Changed
* Add APM retention filter api documentation by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1313
* Update request requirements of CI Visibility public pipelines write API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1349
* Add get APM retention filter endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1352
* Remove beta label notice on create pipeline API endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1367


**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.17.0...v1.18.0

## 1.17.0 / 2023-09-14

### Fixed
* Fix downtimes monitor relationship id schema type by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1309
* Fix passing body in retry logic by @therve in https://github.com/DataDog/datadog-api-client-typescript/pull/1321
### Added
* Add trace_stream to dashboard ListStreamSource by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1282
* Add pagination extension to SLO corrections by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1294
* Adding aas count to the documentation for summary and hourly usage endpoints by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1297
* Add pagination extension to SLOs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1295
* Add pagination extension to monitors by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1296
* Add pagination extension to synthetics tests by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1301
* Add 'style' to sunburst requests by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1300
* Add pagination extension to notebook by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1302
* Add support for dashboard listing pagination parameters by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1306
* Add pagination parameters to downtimes listing by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1308
* Add pagination extension to user list by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1307
* Add pagination extension to team listing by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1310
* Add retry support by @HantingZhang2 in https://github.com/DataDog/datadog-api-client-typescript/pull/1293
* Remove private beta for Downtimes v2 by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1305
* Update v1 monitor api docs to exclude downtimes v2 by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1318
* Add timing scope for response time assertions by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1311
* Add Formula and Function query support to heatmap widgets by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1319
* Add synthetics mobile application testing to usage metering API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1315

## New Contributors
* @HantingZhang2 made their first contribution in https://github.com/DataDog/datadog-api-client-typescript/pull/1293

**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.16.0...v1.17.0

## 1.16.0 / 2023-08-23

### Fixed
* Update team schemas by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1249
* Mark downtime v2 start response as required by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1260
* Document new properties and fix security monitoring schemas by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1248
* Add missing CI App fields `page` and `test_level` by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1225
### Added
* Update stated limit for api/v2/metrics from 14 days to 30 days by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1255
* Add missing sensitive data scanner fields by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1246
* Add Workflow Executions to usage metering API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1257
* Add missing `type` field for OnDemandConcurrencyCap response by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1247
* Add CI Visibility Intelligent Test Runner to usage metering API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1256
* Add custom_links to distribution widget schema by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1263
* Add usage field `region` by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1264
* Add `message` field to audit logs response by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1266
* Add `tags` field to dashboard list response by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1265
* API specs for user team memberships by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1277
* Document `EQUAL` comparator by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1280
* Add persistCookies option synthetics test request by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1279
* Expose sds_scanned_bytes_usage in usage attribution API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1285
* Add support in azure integration endpoint for app service plan filters/cspm/custom metrics by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1278
* Add APM and USM usage attribution type by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1273
* Document new attributes for team models by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1270
### Changed
* Use configuration method for server variables by @therve in https://github.com/DataDog/datadog-api-client-typescript/pull/1284


**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.15.0...v1.16.0

## 1.15.0 / 2023-07-20

### Fixed
* Spans API docs update by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1218
* Fix filter indexes parameter in logs search by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1222
* Fix Spans endpoint schemas by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1241
### Added
* Add support for geomap widget using response_type `event_list` by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1202
* Add support for the spans API endpoints by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1207
* Add a new field additional_query_filters to formula and function slo query by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1219
* Add support for `enable_custom_metrics` in Confluent Account by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1216
* Add missing `id` attribute for Confluent Account Response by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1223
* Fix downtimes v2 schema and add missing field `canceled` by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1228
* Add cloud_cost data source and query definition to dashboards by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1230
* Add missing cloud workload security fields by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1236
* Add `integration_id` field for dashboard list item by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1240
* Add events response fields `message` and `status` by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1237
* Add missing `GetRUMApplications` response field `id` by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1238
* Add missing service definition fields by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1239
* Add overlay type to Dashboards WidgetDisplayType by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1242
* Update IP ranges with remote configuration section by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1244
* Add missing `relationships` to UsersInvitations response by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1245
* Added optional field filters when creating a cloud configuration rule by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1250
### Changed
* Add downtime v2 API in private beta by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1159
* Mark `access_role` as nullable by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1226
### Security
* Bump semver from 6.3.0 to 6.3.1 by @dependabot in https://github.com/DataDog/datadog-api-client-typescript/pull/1232


**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.14.0...v1.15.0

## 1.14.0 / 2023-06-27

### Fixed
* Mark `restricted_roles` as nullable in monitor update request by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1175
* Mark additional usage fields as `nullable` by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1183
* Updated findings api error responses by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1164
* Mark usage metering field `lines_indexed` as `nullable` by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1188
* Update dashboard widget axis field descriptions by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1174
* Fix `CreateGCPSTSAccount` return code and update tests by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1194
* Fix `CreateGCPSTSAccount` response status code by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1198
* Add missing descriptions for authorization scopes in public docs  by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1196
* Fix dateToRFC3339String parsing by @therve in https://github.com/DataDog/datadog-api-client-typescript/pull/1201
* Fix datetime handling more broadly by @therve in https://github.com/DataDog/datadog-api-client-typescript/pull/1203
* Update CI Visibility pipelines write API endpoint fields by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1204
### Added
* Add support for mute findings endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1148
* Expose `database-monitoring` monitor type by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1040
* Add endpoint to get Synthetics default locations by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1182
* Add usage metering RUM Roku fields by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1189
* Add usage metering fields for AWS and Azure cloud cost management by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1191
* Add support for CI Visibility create pipeline events endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1190
* Add isUndefined synthetics assertion operator by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1193
* Add missing Synthetics and Metrics Scope descriptions by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1197
### Changed
* Team name and handle length updates by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1171
### Deprecated
* mark v1 GCP APIs as deprecated by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1185


**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.13.0...v1.14.0

## 1.13.0 / 2023-05-31

### Fixed
* Mark usage fields as nullable by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1116
* Properly mark usage fields as nullable by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1132
* Remove read only attributes from team create and update by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1136
### Added
* Expose `include_breakdown` param for v2 hourly_usage by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1109
* Add support for deserializing `additionalProperties` in GO client by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1101
* Add new grpc assertions for Synthetics tests by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1114
* add additional_query_filters to slo widget  by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1125
* Add `customer_impact_scope` to fields by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1123
* Add notify_end_states and notify_end_types options to downtime by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1127
* Add snapshot timestamp to GetFinding by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1138
* Support schema version parameter in Get and List Service Definition endpoints by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1140
* Add Application Vulnerability Management to usage metering API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1141
* Add formula and function slo query to dash widgets by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1145
* Add secure field to Synthetics Browser Test variables and update docs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1144
* Add MatchingDowntime to monitor schema and with_downtimes parameter to GetMonitor by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1152
* Add auth scopes for the `service_definition` endpoints by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1156
* Update documentation for observability pipeline bytes usage attribution by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1149
* Add option to obfuscate extracted values from Synthetics multistep tests by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1150
* Add support for GCP STS endpoints by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1143
* Add `sort` field to List Stream Widget's request query by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1167
### Changed
* Update spec to change findings limit and security monitoring menu order by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1111
* Require teams_manage scope for creating and deleting teams by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1126
* Update team name and handle length restrictions by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1168
### Deprecated
* Deprecate note for Incident Teams endpoints by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1131


**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.12.0...v1.13.0

## 1.12.0 / 2023-04-18

### Fixed
* Fix application_security_host_top99p usage field by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1069
* Mark `resource_type` attribute as required for Confluent Account by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1083
* Fix spec errors caught with prism validation by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1097
* Fix spans/logs custom metrics delete operation responses by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1103
### Added
* Add support for Incident Todo APIs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1057
* Add supported relations in restriction policy  by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1065
* Add parameter to downtime API for returning creator info by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1068
* Publish the new ingested timeseries metrics for usage attribution by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1053
* Add tags field to dashboard API spec by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1062
* Add pagination support to SearchIncidents by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1075
* Add service catalog v2.1 schema by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1072
* Add team API specs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1070
* Add spans metrics API endpoints specification by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1076
* Add universal service monitoring to usage metering API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1079
* Add a new contact type in service catalog api for schema v2 and v2.1 by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1082
* Add pagination support for the GET service_definitions endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1087
* Publish logs forwarding fields in summary usage API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1085
* Add compressedJsonDescriptor to Synthetics gRPC tests by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1084
* Add region field and note about multiregion start by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1071
* Add AP1 support by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1093
* Add support for shared dashboards endpoints by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1080
### Deprecated
* Deprecate audit logs usage by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1095


**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.11.0...v1.12.0

## 1.11.0 / 2023-03-14

### Added
* Add restriction policy APIs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1024
* Support RUM data source in Query API and fix aggregators by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1029
* Add endpoint to get and set on demand concurrency cap for Synthetics by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1025
* Publish IP allowlist APIs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1012
* Expose Flutter fields to rum product in the meter usage API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1036
* Add profiled fargate tasks to usage attribution by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1041
* Add cipipeline stream to ListStreamSource by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1000
* Add application_security to security monitoring rule type enum by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1039
* Add `ci_pipelines` enum to `FormulaAndFunctionEventsDataSource` by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1051
* Add citest stream to ListStreamSource by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1045
* Add `logs_issue_stream` enum to `ListStreamSource` by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1052
* Add support for Incident Integration Metadata APIs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1042
* Add SLO to GRACE API spec by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1060
* Add audit trail to usage metering API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1059


**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.10.0...v1.11.0

## 1.10.0 / 2023-02-15

### Fixed
* More resilient `date-time` deserialization by @skarimo in https://github.com/DataDog/datadog-api-client-typescript/pull/1009
* Set hosts versions as `type any` by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1022
### Added
* Add orchestrator section in IP ranges by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1013
* Add Cloud Cost Management fields to Usage Metering endpoints by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1019
* Add cloud-cost as a supported query data source by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1007
* Add Cloud Cost And Container Excl Agent Usage Fields by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1023
* Add SLO status and error budget remaining to search API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1028
* Add `sort` field to SLOListWidgetQuery by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1026


**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.9.0...v1.10.0

## 1.9.0 / 2023-02-08

### Fixed
* Mark timeseries values as nullable by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/976
* Add namespaces attribute and rename excluded_attributes in SDS Public API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/988
* Set macV as `type any` by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1003
### Added
* Add httpVersion option to Synthetics API tests by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/981
* Add deprecationDate to security monitoring rule response by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/982
* Add new group by configuration to list stream widget by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/978
* Add synthetics advanced scheduling by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/965
* Add notification preset enum field to monitor options by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/985
* Add support for Cloudflare integration API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/984
* Add support for Fastly account API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/907
* Add monitor configuration policies by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/987
* Support is_cspm_enabled field in GCP integrations by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/996
* Add run workflow widget to dashboard schema by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/990
* Add new missing enum values for `aggregation` and `detectionMethod` by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1005
* Add region to estimated cost and historical cost response by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1006
* Add Usage Metering container_excl_agent_usage fields by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1008
* Add event_stream fields to dashboard list stream widget by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/1011
### Changed
* Move Service account create from users to service accounts by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/994


**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.8.0...v1.9.0

## 1.8.0 / 2023-01-11

### Fixed
* Remove incorrect required fields from CloudConfigurationComplianceRuleOptions by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/958
* Update CI Visibility types of BucketResponse schema by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/960
* Fix logs aggregate integer facets by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/968
### Added
* Add support for query scalar and timeseries endpoints by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/955
* Add estimated rum sessions usage types to UA enums by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/950
* Update API spec to allow primary timeframe, target, and warning by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/963
* Add Usage Metering Cont Usage fields by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/964
* Add secure field to synthetics config variables by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/966
* Add Support for Incident Management Search API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/927
* Add TOTP parameters to Synthetics test options by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/971
### Changed
* Remove indexed logs from Usage Attribution by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/970
* Remove pagination parameter from CI visibility aggregate endpoints by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/975


**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.7.0...v1.8.0

## 1.7.0 / 2022-12-20

### Fixed
* Add missing response fields to MTD usage attribution endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/935
* Reduce and relax `isNode` check by @skarimo in https://github.com/DataDog/datadog-api-client-typescript/pull/938
* Fix missing field in Synthetics tests authentication configuration by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/940
* Validate BDD models in tests by @skarimo in https://github.com/DataDog/datadog-api-client-typescript/pull/904
* Mark `hosts` response version fields as nullable by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/937
### Added
* Add fields for CSPM GCP usage by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/911
* Add offset and limit parameter to SLO correction API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/916
* Add documentation for Logs Pipelines ReferenceTableLogsLookupProcessor  by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/915
* Adding new field for the usage metering infra hosts by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/919
* Add `include_percentiles` field in Logs Custom Metrics by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/896
* Add OAuth support for Synthetics tests by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/923
* Add new billable summary fields by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/932
* RUM Applications Management API add client_token by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/918
* Support GRPC unary calls in Synthetics by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/930
* Add style object to dashboard widget formulas by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/945
* Add enable_samples monitor option by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/948
* Update security_monitoring endpoints for cloud_configuration rules by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/949
* Add support for sensitive data scanner APIs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/942
* Add synthetics_parallel_testing to Usage Metering API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/951
* Synthetics add pagination params to get all tests endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/952
### Changed
* Bump `typescript` to latest by @skarimo in https://github.com/DataDog/datadog-api-client-typescript/pull/905


**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.6.0...v1.7.0

## 1.6.0 / 2022-11-16

### Fixed
* Remove node specific checks and unblock running in workers by @skarimo in https://github.com/DataDog/datadog-api-client-typescript/pull/899
* Fallback on `cross-fetch` only when `fetch` is not available by @skarimo in https://github.com/DataDog/datadog-api-client-typescript/pull/900
* Fix service catalog schema change by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/906
### Added
* Add support for CI Visibility API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/880
* Add support for querying logs in Online Archives by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/871
* Add new SDS fields to usage API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/881
* Remove Beta status for SLO history endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/883
* Update formula and function monitor enum datasource by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/889
* Add scheduling_options to monitor definition by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/890
* Appsec Fargate Public Documentation by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/893
* Adds noScreenshot to SyntheticsStep by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/895
* Add support for xpath assertions in synthetics tests by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/876
* Add bodyType to Synthetics request by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/901
### Changed
* Target es6 javascript by @skarimo in https://github.com/DataDog/datadog-api-client-typescript/pull/887


**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.5.0...v1.6.0

## 1.5.0 / 2022-10-24

### Fixed
* Add Default Rule ID in SignalRuleResponseQuery by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/868
* Remove incident's resolved attribute from update requests by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/869
* Fix event monitor created_at by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/870
* Fix error handling in APIs by @therve in https://github.com/DataDog/datadog-api-client-typescript/pull/875
* Fix spectral rules by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/873
### Added
* Add notify_by monitor option by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/862
* Add support for service definitions APIs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/874
* Add support for confluent cloud integration by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/813
### Deprecated
* Deprecate metric field of Security Monitoring Rules by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/878


**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.4.0...v1.5.0

## 1.4.0 / 2022-10-03

### Fixed
* Handle errors in deserialization errors by @therve in https://github.com/DataDog/datadog-api-client-typescript/pull/836
* Refactor RuleQuery models by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/854
* Fix SearchSLO response structure by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/856
* Fix debug output by @therve in https://github.com/DataDog/datadog-api-client-typescript/pull/857
### Added
* Add ListActiveConfigurations endpoint and add new filter[queried] param to list tag configurations endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/785
* Add doesNotExist to synthetics operator enum by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/825
* Add TopologyMapWidget to dashboard schema by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/828
* Add Overall Status support to SLO Search API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/830
* Add APM Fargate to Usage Metering API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/824
* Add support for template variable multiselect in dashboards by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/835
* Add storage option to widget query definitions by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/840
* Add support for retrieving a security signal by ID by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/848
* Add support for signal correlation API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/841
* Add support for SLO List widget by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/847
* Add new historical_cost endpoint, and update estimate_cost by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/839
* Add support for incident attachment APIs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/852

## New Contributors
* @nkzou made their first contribution in https://github.com/DataDog/datadog-api-client-typescript/pull/822

**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.3.0...v1.4.0

## 1.3.0 / 2022-08-31

### Fixed
* Update Pagerduty operation `DeletePagerDutyIntegrationService` response status code by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/778
### Added
* Add support for digest auth in synthetics tests by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/786
* Add support for RUM application endpoints by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/787
* add priority parameters for dashboard monitor summary widget by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/794
* Add `logs_pattern_stream` to `list_stream` widget source by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/797
* Add group_retention_duration and on_missing_data monitor options by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/789
* Expose CSPM aws host count in Usage Metering API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/809
* Add support for configuring zstdCompressorCallback by @skarimo in https://github.com/DataDog/datadog-api-client-typescript/pull/811
* Add estimated ingested logs attribution by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/779
* Add org region to usage summary and billable usage summary by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/804
* add compression methods to metric payloads by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/775
* Add role relationships to RoleUpdateData by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/806
* Add `ci_tests` enum to FormulaAndFunctionEventsDataSource by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/805
* Add missing options and request option to synthetics test by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/796
* Add support for global variable from multistep synthetics tests by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/765
### Changed
* update deprecated usage attribution API docs to direct users to migra… by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/798
* [Synthetics] remove started form eventType enum by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/800

## New Contributors
* @victorien-provenzano made their first contribution in https://github.com/DataDog/datadog-api-client-typescript/pull/791

**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.2.0...v1.3.0

## 1.2.0 / 2022-08-01

### Fixed
* Add synthetics results api replay only tests by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/763
### Added
* docs(dataviz): update Treemap widget definition with deprecated properties + updated description [VIZZ-2305] by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/764
* Add hourly usage v2 endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/749
* Add metrics field in the RuleQuery by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/750
* Add support for Events V2 endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/727
* [RQ-2492]: Add custom_events to list of product families in hourly-usage api. by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/774
* Re-introduce Estimated Cost API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/780


**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.1.0...v1.2.0

## 1.1.0 / 2022-07-19

### Fixed
* Fix de/serialization of Array types by @skarimo in https://github.com/DataDog/datadog-api-client-typescript/pull/721
* Remove include_percentiles default by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/734
* Mark message as required for Synthetics tests by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/729
### Added
* Add distribution points intake endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/693
* Add height and width params to graph snapshot by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/716
* Add support for defining histogram requests in Distribution widgets by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/700
* Add DowngradeOrg endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/718
* Add new options for new value detection type on security monitoring rules by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/709
* Add ci execution rule in Synthetics options by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/710
* Add SLO Search API endpoint  by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/630
* New usage metering endpoint for estimated cost by org by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/737
* Add estimated indexed spans usage attribution by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/736
* Handle raw  json for additionalProperties in typescript  by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/707
* Add Application Security Monitoring Hosts Attribution by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/738
* Add support for security monitoring rule dynamic criticality by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/723
* Update IP ranges with synthetics private locations section by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/741
* Add new products to billable summary by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/744
* Update usage attribution enums by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/739
* Add estimated ingested spans to usage attribution by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/755
* Add v2 Security monitoring signals triage operations. by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/745
### Changed
* Remove unstable marker on security list signal endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/715
* Update metric intake v2 accept response by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/742
* Add description of metric type enums by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/756
* remove x-unstable property for usage attribution endpoints by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/762

## New Contributors
* @jybp made their first contribution in https://github.com/DataDog/datadog-api-client-typescript/pull/732

**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.0.0...v1.1.0

## 1.0.0 / 2022-06-10

### Fixed
* Fix org name maximum by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/584
* Fix pagination for top avg metrics endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/589
* Make type optional for synthetics basic auth model by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/614
* Reduce number of circular dependencies by @therve in https://github.com/DataDog/datadog-api-client-typescript/pull/616
* Set correct type for `tags` property by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/631
* Fix debug mode by @therve in https://github.com/DataDog/datadog-api-client-typescript/pull/639
* Remove unused pararameter from authn mapping by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/662
* AuthN Mapping spec cleanup to match implementation by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/685
* Fix additionalProperties on SyntheticsAPITestResultData by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/705
* Fix synthetics vitals type by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/706
### Added
* [RUM] Add search endpoints by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/551
* Add support for getting online archive usage by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/564
* Add endpoint for retrieving audit logs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/563
* Export ObjectSerializer by @therve in https://github.com/DataDog/datadog-api-client-typescript/pull/577
* Add support for Error Tracking monitors by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/586
* Add support for `ci-pipelines` monitor using Formulas and Functions by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/594
* Add aggregate endpoint for RUM by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/605
* Add  `median` aggregation functions to RUM and logs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/612
* Add endpoint for validation of existing monitors by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/613
* Create new ListStreamSource types in order to deprecate ISSUE_STREAM by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/621
* [Query Value Widget] Add the timeseries background by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/611
* Add `restricted_roles` to Synthetics tests and private locations by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/623
* Add v2 SAML config IdP Metadata upload endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/629
* Support pagination in Python by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/634
* Add Usage API endpoint for observability-pipelines and add properties to v1 GetUsageSummary by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/609
* Add Historical Chargeback Summary endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/643
* Expose v2 usage endpoint for application security monitoring by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/651
* Add `rehydration_max_scan_size_in_gb` field to Logs Archives by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/647
* Add `mute_first_recovery_notification` option to downtime by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/624
* Add lambda traced invocations usage endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/660
* Expose new usage field for react sessions by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/663
* Add missing option and enum value for SecurityMonitoringRule by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/672
* Add pagination methods by @therve in https://github.com/DataDog/datadog-api-client-typescript/pull/671
* Support additional properties by @therve in https://github.com/DataDog/datadog-api-client-typescript/pull/675
* Adds docs for metric estimate endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/648
* Allow additional log attributes by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/642
* Add v2 endpoint for submitting series by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/599
* Add `ci-tests` monitor type by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/670
* Add RUM settings schema to synthetics tests by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/683
* Add v1 signal triage endpoints by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/678
* Add connection to synthetics assertion type enum by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/688
* Add grpc subtype to synthetics tests by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/661
* Add include descendants to monthly and hourly usage attribution APIs by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/702
* Add v2 endpoints for Opsgenie Integration by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/695
### Changed
* Handle min/max items to create tuple types by @therve in https://github.com/DataDog/datadog-api-client-typescript/pull/669
* Remove unstable marker from SLO corrections API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/694
* Remove unstable/beta note since Metrics Without Limits is GA by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/699
* Create a common package by @therve in https://github.com/DataDog/datadog-api-client-typescript/pull/680
### Removed
* Remove `lambda_usage` and `lambda_percentage` from usage API by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/602
* [dashboards] Removed `issue_stream` type from `ListStreamSource` by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/626
### Deprecated
* [monitors] Deprecate `locked` property and clarify documentation for `restricted_roles` by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/579
* Deprecate old usage apis by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/665


**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.0.0-beta.9...v1.0.0

## 1.0.0-beta.9 / 2022-03-03

### Fixed
* Fix event intake response by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/541
* Fix type for `date` field in `LogsByRetentionMonthlyUsage` by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/553
* Make `typedoc` a devDependency by @Nevon in https://github.com/DataDog/datadog-api-client-typescript/pull/554
### Added
* [Synthetics] Add missing option for SSL tests by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/544
* Add impossible travel detection method by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/548
* Add CI App usage endpoint and usage summary columns by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/552
### Removed
* Don't distribute tests directory by @skarimo in https://github.com/DataDog/datadog-api-client-typescript/pull/547
### Security
* Bump url-parse from 1.5.6 to 1.5.9 by @dependabot in https://github.com/DataDog/datadog-api-client-typescript/pull/557

## New Contributors
* @Nevon made their first contribution in https://github.com/DataDog/datadog-api-client-typescript/pull/554

**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.0.0-beta.8...v1.0.0-beta.9

## 1.0.0-beta.8 / 2022-02-18

### Fixed
* Handle lack of process variable by @therve in https://github.com/DataDog/datadog-api-client-typescript/pull/494
* Add missing type to `CloudWorkloadSecurityAgentRuleAttributes` by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/529
* Add missing type to enum by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/531
* Add nullable user relationships to incidents and use this relationship schema for `commander_user` by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/495
### Added
* Add organization metadata to additional Usage API responses by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/504
* Add support for formula and function in monitors by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/508
* Add endpoint for managing SAML AuthN mappings by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/506
* [Synthetics] Add `isCritical` to browser test steps by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/513
* Add metrics bulk-config endpoint by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/510
* Add support for "estimated usage attribution" by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/526
* Add org metadata for all hourly usage endpoints by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/530
### Changed
* Add CSPM usage fields and change properties to nullable doubles by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/488
* Use cross-fetch instead of node-fetch by @therve in https://github.com/DataDog/datadog-api-client-typescript/pull/498
* Add synthetics test result failure field by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/505
* Refactor internal APIs by @therve in https://github.com/DataDog/datadog-api-client-typescript/pull/515
* Fix funnel steps definition by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/521
* Extract incident meta object by @api-clients-generation-pipeline in https://github.com/DataDog/datadog-api-client-typescript/pull/525
### Security
* Bump node-fetch from 2.6.1 to 2.6.7 by @dependabot in https://github.com/DataDog/datadog-api-client-typescript/pull/500

## New Contributors
* @skarimo made their first contribution in https://github.com/DataDog/datadog-api-client-typescript/pull/509

**Full Changelog**: https://github.com/DataDog/datadog-api-client-typescript/compare/v1.0.0-beta.7...v1.0.0-beta.8

## 1.0.0-beta.7 / 2022-01-21

* [Added] Add `filter[deleted]` parameter for searching recently deleted dashboards. See [#479](https://github.com/DataDog/datadog-api-client-typescript/pull/479).
* [Added] Expose new signal configuration for timeout. See [#484](https://github.com/DataDog/datadog-api-client-typescript/pull/484).
* [Added] Add support for authentication and proxy options in Synthetics. See [#443](https://github.com/DataDog/datadog-api-client-typescript/pull/443).
* [Added] Support formulas and functions in Treemap Widget. See [#473](https://github.com/DataDog/datadog-api-client-typescript/pull/473).
* [Added] Add Cloud Workload Security Agent Rules API. See [#460](https://github.com/DataDog/datadog-api-client-typescript/pull/460).
* [Added] Add `offset` and `limit` parameters to usage listing endpoint. See [#466](https://github.com/DataDog/datadog-api-client-typescript/pull/466).
* [Added] Add monthly usage attribution API spec. See [#452](https://github.com/DataDog/datadog-api-client-typescript/pull/452).
* [Added] Add missing hosts metadata fields. See [#447](https://github.com/DataDog/datadog-api-client-typescript/pull/447).
* [Added] Add `replay_session_count ` and update documentation for `rum_session_count`. See [#465](https://github.com/DataDog/datadog-api-client-typescript/pull/465).
* [Added] Add retry options for a step in Synthetics multistep test. See [#455](https://github.com/DataDog/datadog-api-client-typescript/pull/455).
* [Added] Document `author_name` in dashboard response. See [#453](https://github.com/DataDog/datadog-api-client-typescript/pull/453).
* [Added] Add organization metadata for RUM sessions usage and expose `rum_browser_and_mobile_session_count`. See [#448](https://github.com/DataDog/datadog-api-client-typescript/pull/448).
* [Added] Add endpoint to retrieve hourly usage attribution. See [#426](https://github.com/DataDog/datadog-api-client-typescript/pull/426).
* [Added] Add support for scoped application keys. See [#408](https://github.com/DataDog/datadog-api-client-typescript/pull/408).
* [Added] Add endpoint for cloning roles. See [#434](https://github.com/DataDog/datadog-api-client-typescript/pull/434).
* [Added] Add organization metadata for audit logs, CWS, CSPM, DBM. See [#440](https://github.com/DataDog/datadog-api-client-typescript/pull/440).
* [Added] Add `ci-pipelines alert` to monitors enum. See [#433](https://github.com/DataDog/datadog-api-client-typescript/pull/433).
* [Added] Add support for sunburst widget in dashboard. See [#438](https://github.com/DataDog/datadog-api-client-typescript/pull/438).
* [Added] Add Limit Note for Hourly Requests. See [#403](https://github.com/DataDog/datadog-api-client-typescript/pull/403).
* [Added] Add support for unstable operations. See [#402](https://github.com/DataDog/datadog-api-client-typescript/pull/402).
* [Added] Expose estimated logs usage in Usage Attribution API. See [#404](https://github.com/DataDog/datadog-api-client-typescript/pull/404).
* [Added] Add endpoint to get corrections applied to an SLO. See [#386](https://github.com/DataDog/datadog-api-client-typescript/pull/386).
* [Added] Expose `public_id` and `org_name` in Usage API response. See [#390](https://github.com/DataDog/datadog-api-client-typescript/pull/390).
* [Added] Document query in `MonitorSearchResult`. See [#387](https://github.com/DataDog/datadog-api-client-typescript/pull/387).
* [Added] Add 429 error responses. See [#371](https://github.com/DataDog/datadog-api-client-typescript/pull/371).
* [Added] Add support for profiled Fargate tasks in Usage API. See [#368](https://github.com/DataDog/datadog-api-client-typescript/pull/368).
* [Added] Add support for `websocket` synthetics tests. See [#369](https://github.com/DataDog/datadog-api-client-typescript/pull/369).
* [Added] Add support for Synthetics UDP API tests. See [#363](https://github.com/DataDog/datadog-api-client-typescript/pull/363).
* [Added] Add trigger synthetics tests endpoint. See [#337](https://github.com/DataDog/datadog-api-client-typescript/pull/337).
* [Added] Add RUM Units to usage metering API. See [#357](https://github.com/DataDog/datadog-api-client-typescript/pull/357).
* [Added] Add formulas and functions support to change widget. See [#263](https://github.com/DataDog/datadog-api-client-typescript/pull/263).
* [Added] Add support for Azure `automute` option. See [#343](https://github.com/DataDog/datadog-api-client-typescript/pull/343).
* [Added] Add v2 intake endpoint. See [#336](https://github.com/DataDog/datadog-api-client-typescript/pull/336).
* [Fixed] Clarify required fields for `SyntheticsAPIStep`, `SyntheticsAPITest`, and `SyntheticsBrowserTest`. See [#367](https://github.com/DataDog/datadog-api-client-typescript/pull/367).
* [Fixed] Fixes to Cloud Workload Security API. See [#477](https://github.com/DataDog/datadog-api-client-typescript/pull/477).
* [Fixed] Make downtime weekdays nullable. See [#457](https://github.com/DataDog/datadog-api-client-typescript/pull/457).
* [Fixed] Fix a typo in an incident field attribute description. See [#415](https://github.com/DataDog/datadog-api-client-typescript/pull/415).
* [Fixed] Fix `SecurityMonitoringSignal.attributes.tags` type. See [#417](https://github.com/DataDog/datadog-api-client-typescript/pull/417).
* [Fixed] Allow null in required field. See [#421](https://github.com/DataDog/datadog-api-client-typescript/pull/421).
* [Fixed] Be more resilient to plain text errors. See [#399](https://github.com/DataDog/datadog-api-client-typescript/pull/399).
* [Fixed] Fix monitor `timeout_h` example and limits. See [#382](https://github.com/DataDog/datadog-api-client-typescript/pull/382).
* [Fixed] Remove event title length constraint. See [#379](https://github.com/DataDog/datadog-api-client-typescript/pull/379).
* [Fixed] Mark `batch_id` in Synthetics Trigger CI response as nullable. See [#373](https://github.com/DataDog/datadog-api-client-typescript/pull/373).
* [Fixed] SLO Correction attributes `rrule` and `duration` can be nullable. See [#365](https://github.com/DataDog/datadog-api-client-typescript/pull/365).
* [Fixed] Change `UsageNetworkFlowsHour.indexed_event_count` to match actual API. See [#362](https://github.com/DataDog/datadog-api-client-typescript/pull/362).
* [Fixed] Fix type for `ratio_in_month` in usage metering. See [#352](https://github.com/DataDog/datadog-api-client-typescript/pull/352).
* [Changed] Use pako for compressing payloads. See [#487](https://github.com/DataDog/datadog-api-client-typescript/pull/487).
* [Changed] Remove read only fields in `EventCreateRequest`. See [#475](https://github.com/DataDog/datadog-api-client-typescript/pull/475).
* [Changed] Change pagination arguments for querying usage attribution. See [#451](https://github.com/DataDog/datadog-api-client-typescript/pull/451).
* [Changed] Fix required target in Synthetics assertions and type in step results. See [#366](https://github.com/DataDog/datadog-api-client-typescript/pull/366).
* [Deprecated] Remove session counts from RUM units response. See [#429](https://github.com/DataDog/datadog-api-client-typescript/pull/429).
* [Removed] Remove deprecated AgentRule field in Security Rules API for CWS. See [#446](https://github.com/DataDog/datadog-api-client-typescript/pull/446).

## 1.0.0-beta.6 / 2021-11-03

* [Added] Added `available_values` property to template variables schema. See [#258](https://github.com/DataDog/datadog-api-client-typescript/pull/258).
* [Added] Add `follow_redirects` options to test request in Synthetics. See [#267](https://github.com/DataDog/datadog-api-client-typescript/pull/267).
* [Added] ApmDependencyStatsQuery for formulas and functions dashboard widgets. See [#278](https://github.com/DataDog/datadog-api-client-typescript/pull/278).
* [Added] Add formula and function APM resource stats query definition for dashboards. See [#279](https://github.com/DataDog/datadog-api-client-typescript/pull/279).
* [Added] Add support for funnel widget in dashboards. See [#286](https://github.com/DataDog/datadog-api-client-typescript/pull/286).
* [Added] Add information about creator to Synthetics tests details. See [#295](https://github.com/DataDog/datadog-api-client-typescript/pull/295).
* [Added] Add support for gzip and deflate encoding. See [#291](https://github.com/DataDog/datadog-api-client-typescript/pull/291).
* [Added] Add support for formulas and functions in the Scatterplot Widget for dashboards. See [#284](https://github.com/DataDog/datadog-api-client-typescript/pull/284).
* [Added] Document encoding in metrics intake. See [#306](https://github.com/DataDog/datadog-api-client-typescript/pull/306).
* [Added] Add `servername` property to SSL Synthetics tests request. See [#305](https://github.com/DataDog/datadog-api-client-typescript/pull/305).
* [Added] Add `renotify_occurrences` and `renotify_statuses` monitor options. See [#315](https://github.com/DataDog/datadog-api-client-typescript/pull/315).
* [Added] Add `type` and `is_template` properties to notebooks. See [#317](https://github.com/DataDog/datadog-api-client-typescript/pull/317).
* [Added] Add endpoint to get details of a Synthetics batch. See [#262](https://github.com/DataDog/datadog-api-client-typescript/pull/262).
* [Added] Add SDS to usage metering endpoint. See [#321](https://github.com/DataDog/datadog-api-client-typescript/pull/321).
* [Added] Add `metrics_collection_enabled`, `cspm_resource_collection_enabled ` and `resource_collection_enabled` to AWS integration request. See [#319](https://github.com/DataDog/datadog-api-client-typescript/pull/319).
* [Added] Add `apm_stats_query` property to `DistributionWidgetRequest`. See [#328](https://github.com/DataDog/datadog-api-client-typescript/pull/328).
* [Added] Add aggregations attribute to v2 metric tag configuration. See [#273](https://github.com/DataDog/datadog-api-client-typescript/pull/273).
* [Added] Add support for RRULE fields in SLO corrections. See [#302](https://github.com/DataDog/datadog-api-client-typescript/pull/302).
* [Added] Improve typescript server management. See [#322](https://github.com/DataDog/datadog-api-client-typescript/pull/322).
* [Fixed] Fix SLO history error response type for overall errors. See [#265](https://github.com/DataDog/datadog-api-client-typescript/pull/265).
* [Fixed] Bump url-parse from 1.5.1 to 1.5.2. See [#270](https://github.com/DataDog/datadog-api-client-typescript/pull/270).
* [Fixed] Mark SLO Correction Type as required. See [#264](https://github.com/DataDog/datadog-api-client-typescript/pull/264).
* [Fixed] Make the name property required for APM Dependency Stat Query Dashboard Widget. See [#283](https://github.com/DataDog/datadog-api-client-typescript/pull/283).
* [Fixed] Show body content for unknown responses. See [#287](https://github.com/DataDog/datadog-api-client-typescript/pull/287).
* [Fixed] Fix typo in usage attribution field names for profiled containers. See [#296](https://github.com/DataDog/datadog-api-client-typescript/pull/296).
* [Fixed] Make sure that OpenAPI definition are valid with real server responses. See [#294](https://github.com/DataDog/datadog-api-client-typescript/pull/294).
* [Fixed] Fix incidents schemas. See [#303](https://github.com/DataDog/datadog-api-client-typescript/pull/303).
* [Fixed] `IncidentFieldAttributesMultipleValue` can be nullable. See [#304](https://github.com/DataDog/datadog-api-client-typescript/pull/304).
* [Fixed] Remove event title length constraint. See [#300](https://github.com/DataDog/datadog-api-client-typescript/pull/300).
* [Fixed] Use plural form for dbm hosts usage properties. See [#312](https://github.com/DataDog/datadog-api-client-typescript/pull/312).
* [Security] Bump tmpl from 1.0.4 to 1.0.5. See [#289](https://github.com/DataDog/datadog-api-client-typescript/pull/289).
* [Changed] Fix SLO history schema for groups and monitors fields. See [#272](https://github.com/DataDog/datadog-api-client-typescript/pull/272).
* [Changed] Remove metadata from required list for metric SLO history endpoint. See [#277](https://github.com/DataDog/datadog-api-client-typescript/pull/277).
* [Changed] Use AVG aggregation function for DBM queries. See [#290](https://github.com/DataDog/datadog-api-client-typescript/pull/290).
* [Changed] Enable compression in responses. See [#314](https://github.com/DataDog/datadog-api-client-typescript/pull/314).
* [Changed] Update Synthetics CI test metadata. See [#311](https://github.com/DataDog/datadog-api-client-typescript/pull/311).
* [Deprecated] Update property descriptions for Dashboard RBAC release. See [#335](https://github.com/DataDog/datadog-api-client-typescript/pull/335).

## 1.0.0-beta.5 / 2021-08-27

* [Added] Add config variables to Synthetics browser test config. See [#257](https://github.com/DataDog/datadog-api-client-typescript/pull/257).
* [Added] Add DBM usage endpoint. See [#244](https://github.com/DataDog/datadog-api-client-typescript/pull/244).
* [Added] Add `audit alert` monitor type. See [#254](https://github.com/DataDog/datadog-api-client-typescript/pull/254).
* [Added] Add `batch_id` to the synthetics trigger endpoint response. See [#252](https://github.com/DataDog/datadog-api-client-typescript/pull/252).
* [Added] Adding support for security monitoring rule `type` property. See [#242](https://github.com/DataDog/datadog-api-client-typescript/pull/242).
* [Added] Add events data source to Dashboard widgets. See [#243](https://github.com/DataDog/datadog-api-client-typescript/pull/243).
* [Added] Add restricted roles for Synthetics global variables. See [#248](https://github.com/DataDog/datadog-api-client-typescript/pull/248).
* [Added] Add webhooks integration. See [#247](https://github.com/DataDog/datadog-api-client-typescript/pull/247).
* [Added] Add missing synthetics variable parser type `x_path`. See [#246](https://github.com/DataDog/datadog-api-client-typescript/pull/246).
* [Added] Improve resiliency of typescript SDK when deserialising enums/oneOfs. See [#217](https://github.com/DataDog/datadog-api-client-typescript/pull/217).
* [Added] Add `audit_stream` to `ListStreamSource`. See [#236](https://github.com/DataDog/datadog-api-client-typescript/pull/236).
* [Added] Add percentile to dashboard `WidgetAggregator` schema. See [#232](https://github.com/DataDog/datadog-api-client-typescript/pull/232).
* [Added] Add `id_str` property to Event response. See [#238](https://github.com/DataDog/datadog-api-client-typescript/pull/238).
* [Added] Add edge to Synthetics devices. See [#241](https://github.com/DataDog/datadog-api-client-typescript/pull/241).
* [Added] Add endpoints to manage Service Accounts v2. See [#224](https://github.com/DataDog/datadog-api-client-typescript/pull/224).
* [Added] Add `new_group_delay` and deprecate `new_host_delay` monitor properties. See [#235](https://github.com/DataDog/datadog-api-client-typescript/pull/235).
* [Added] Add `include_descendants` param to usage attribution API. See [#240](https://github.com/DataDog/datadog-api-client-typescript/pull/240).
* [Added] Add support for list widget in dashboards. See [#206](https://github.com/DataDog/datadog-api-client-typescript/pull/206).
* [Added] Extend dashbords table widget requests to support formulas and functions. See [#223](https://github.com/DataDog/datadog-api-client-typescript/pull/223).
* [Added] Add CSPM to usage attribution. See [#214](https://github.com/DataDog/datadog-api-client-typescript/pull/214).
* [Added] Add support for dashboard bulk delete, restore endpoints. See [#204](https://github.com/DataDog/datadog-api-client-typescript/pull/204).
* [Added] Add support for audit logs data source in dashboards. See [#218](https://github.com/DataDog/datadog-api-client-typescript/pull/218).
* [Fixed] Fix DD_SITE management. See [#259](https://github.com/DataDog/datadog-api-client-typescript/pull/259).
* [Fixed] Minor fixes of the incident schema. See [#249](https://github.com/DataDog/datadog-api-client-typescript/pull/249).

## 1.0.0-beta.4 / 2021-07-14

* [Added] Add `allow_insecure` option for multistep steps in Synthetics. See [#212](https://github.com/DataDog/datadog-api-client-typescript/pull/212).
* [Added] Add support for ` GET /api/v2/application_keys/{app_key_id}`. See [#205](https://github.com/DataDog/datadog-api-client-typescript/pull/205).
* [Added] Add `meta` property with pagination info to `SLOCorrectionList` endpoint response. See [#202](https://github.com/DataDog/datadog-api-client-typescript/pull/202).
* [Added] Add support for `treemap` widget. See [#195](https://github.com/DataDog/datadog-api-client-typescript/pull/195).
* [Added] Add missing properties `query_index` and `tag_set` to `MetricsQueryMetadata`. See [#186](https://github.com/DataDog/datadog-api-client-typescript/pull/186).
* [Added] Add missing fields `hasExtendedTitle`, `type`, `version` and `updateAuthorId` for Security Monitoring Rule endpoints. See [#182](https://github.com/DataDog/datadog-api-client-typescript/pull/182).
* [Added] Dashboard RBAC role support. See [#179](https://github.com/DataDog/datadog-api-client-typescript/pull/179).
* [Added] Add missing fields in usage billable summary keys. See [#176](https://github.com/DataDog/datadog-api-client-typescript/pull/176).
* [Fixed] Fix `status` property name for browser error status in Synthetics. See [#213](https://github.com/DataDog/datadog-api-client-typescript/pull/213).
* [Fixed] Remove US only constraint for AWS tag filtering. See [#189](https://github.com/DataDog/datadog-api-client-typescript/pull/189).
* [Fixed] Handle null in query metrics unit. See [#184](https://github.com/DataDog/datadog-api-client-typescript/pull/184).
* [Security] Bump color-string from 1.5.4 to 1.5.5. See [#200](https://github.com/DataDog/datadog-api-client-typescript/pull/200).
* [Changed] Add separate schema for deleting AWS account. See [#211](https://github.com/DataDog/datadog-api-client-typescript/pull/211).
* [Changed] Specify format of `report_id` parameter. See [#209](https://github.com/DataDog/datadog-api-client-typescript/pull/209).
* [Changed] Remove Synthetics tick interval enum. See [#187](https://github.com/DataDog/datadog-api-client-typescript/pull/187).
* [Removed] Remove deprecated endpoints `/api/v1/usage/traces` and `/api/v1/usage/tracing-without-limits`. See [#215](https://github.com/DataDog/datadog-api-client-typescript/pull/215).

## 1.0.0-beta.3 / 2021-06-09

* [Added] Add monitor name and priority options. See [#173](https://github.com/DataDog/datadog-api-client-typescript/pull/173).
* [Fixed] Fix type of day/month response attribute in custom metrics usage. See [#170](https://github.com/DataDog/datadog-api-client-typescript/pull/170).
* [Added] Add CWS to usage metering endpoint. See [#155](https://github.com/DataDog/datadog-api-client-typescript/pull/155).
* [Changed] usage metering - rename compliance to cspm and add audit logs. See [#168](https://github.com/DataDog/datadog-api-client-typescript/pull/168).

## 1.0.0-beta.0 / 2021-05-31

* [Added] Initial beta release of the Datadog API Client
