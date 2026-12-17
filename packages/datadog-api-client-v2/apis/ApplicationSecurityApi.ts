import {
  BaseAPIRequestFactory,
  RequiredError,
} from "../../datadog-api-client-common/baseapi";
import {
  Configuration,
  applySecurityAuthentication,
} from "../../datadog-api-client-common/configuration";
import {
  RequestContext,
  HttpMethod,
  ResponseContext,
} from "../../datadog-api-client-common/http/http";

import { logger } from "../../../logger";
import { ObjectSerializer } from "../models/ObjectSerializer";
import { ApiException } from "../../datadog-api-client-common/exception";

import { APIErrorResponse } from "../models/APIErrorResponse";
import { ApplicationSecurityDataScannerCreateRequest } from "../models/ApplicationSecurityDataScannerCreateRequest";
import { ApplicationSecurityDataScannerResponse } from "../models/ApplicationSecurityDataScannerResponse";
import { ApplicationSecurityDataScannersResponse } from "../models/ApplicationSecurityDataScannersResponse";
import { ApplicationSecurityDataScannerUpdateRequest } from "../models/ApplicationSecurityDataScannerUpdateRequest";
import { ApplicationSecurityPolicyCreateRequest } from "../models/ApplicationSecurityPolicyCreateRequest";
import { ApplicationSecurityPolicyListResponse } from "../models/ApplicationSecurityPolicyListResponse";
import { ApplicationSecurityPolicyResponse } from "../models/ApplicationSecurityPolicyResponse";
import { ApplicationSecurityPolicyUpdateRequest } from "../models/ApplicationSecurityPolicyUpdateRequest";
import { ApplicationSecurityServicesResponse } from "../models/ApplicationSecurityServicesResponse";
import { ApplicationSecurityWafCustomRuleCreateRequest } from "../models/ApplicationSecurityWafCustomRuleCreateRequest";
import { ApplicationSecurityWafCustomRuleListResponse } from "../models/ApplicationSecurityWafCustomRuleListResponse";
import { ApplicationSecurityWafCustomRuleResponse } from "../models/ApplicationSecurityWafCustomRuleResponse";
import { ApplicationSecurityWafCustomRuleUpdateRequest } from "../models/ApplicationSecurityWafCustomRuleUpdateRequest";
import { ApplicationSecurityWafExclusionFilterCreateRequest } from "../models/ApplicationSecurityWafExclusionFilterCreateRequest";
import { ApplicationSecurityWafExclusionFilterResponse } from "../models/ApplicationSecurityWafExclusionFilterResponse";
import { ApplicationSecurityWafExclusionFiltersResponse } from "../models/ApplicationSecurityWafExclusionFiltersResponse";
import { ApplicationSecurityWafExclusionFilterUpdateRequest } from "../models/ApplicationSecurityWafExclusionFilterUpdateRequest";
import { JSONAPIErrorResponse } from "../models/JSONAPIErrorResponse";

export class ApplicationSecurityApiRequestFactory extends BaseAPIRequestFactory {
  public async createApplicationSecurityDataScanner(
    body: ApplicationSecurityDataScannerCreateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn(
      "Using unstable operation 'createApplicationSecurityDataScanner'"
    );
    if (
      !_config.unstableOperations["v2.createApplicationSecurityDataScanner"]
    ) {
      throw new Error(
        "Unstable operation 'createApplicationSecurityDataScanner' is disabled"
      );
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createApplicationSecurityDataScanner");
    }

    // Path Params
    const localVarPath = "/api/v2/security/application_security/data_scanners";

    // Make Request Context
    const requestContext = _config
      .getServer(
        "v2.ApplicationSecurityApi.createApplicationSecurityDataScanner"
      )
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "ApplicationSecurityDataScannerCreateRequest",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async createApplicationSecurityWafCustomRule(
    body: ApplicationSecurityWafCustomRuleCreateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createApplicationSecurityWafCustomRule");
    }

    // Path Params
    const localVarPath = "/api/v2/remote_config/products/asm/waf/custom_rules";

    // Make Request Context
    const requestContext = _config
      .getServer(
        "v2.ApplicationSecurityApi.createApplicationSecurityWafCustomRule"
      )
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "ApplicationSecurityWafCustomRuleCreateRequest",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async createApplicationSecurityWafExclusionFilter(
    body: ApplicationSecurityWafExclusionFilterCreateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError(
        "body",
        "createApplicationSecurityWafExclusionFilter"
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/remote_config/products/asm/waf/exclusion_filters";

    // Make Request Context
    const requestContext = _config
      .getServer(
        "v2.ApplicationSecurityApi.createApplicationSecurityWafExclusionFilter"
      )
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "ApplicationSecurityWafExclusionFilterCreateRequest",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async createApplicationSecurityWafPolicy(
    body: ApplicationSecurityPolicyCreateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createApplicationSecurityWafPolicy");
    }

    // Path Params
    const localVarPath = "/api/v2/remote_config/products/asm/waf/policies";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ApplicationSecurityApi.createApplicationSecurityWafPolicy")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "ApplicationSecurityPolicyCreateRequest",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async deleteApplicationSecurityDataScanner(
    scannerId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn(
      "Using unstable operation 'deleteApplicationSecurityDataScanner'"
    );
    if (
      !_config.unstableOperations["v2.deleteApplicationSecurityDataScanner"]
    ) {
      throw new Error(
        "Unstable operation 'deleteApplicationSecurityDataScanner' is disabled"
      );
    }

    // verify required parameter 'scannerId' is not null or undefined
    if (scannerId === null || scannerId === undefined) {
      throw new RequiredError(
        "scannerId",
        "deleteApplicationSecurityDataScanner"
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/security/application_security/data_scanners/{scanner_id}".replace(
        "{scanner_id}",
        encodeURIComponent(String(scannerId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer(
        "v2.ApplicationSecurityApi.deleteApplicationSecurityDataScanner"
      )
      .makeRequestContext(localVarPath, HttpMethod.DELETE);
    requestContext.setHeaderParam("Accept", "*/*");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async deleteApplicationSecurityWafCustomRule(
    customRuleId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'customRuleId' is not null or undefined
    if (customRuleId === null || customRuleId === undefined) {
      throw new RequiredError(
        "customRuleId",
        "deleteApplicationSecurityWafCustomRule"
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/remote_config/products/asm/waf/custom_rules/{custom_rule_id}".replace(
        "{custom_rule_id}",
        encodeURIComponent(String(customRuleId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer(
        "v2.ApplicationSecurityApi.deleteApplicationSecurityWafCustomRule"
      )
      .makeRequestContext(localVarPath, HttpMethod.DELETE);
    requestContext.setHeaderParam("Accept", "*/*");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async deleteApplicationSecurityWafExclusionFilter(
    exclusionFilterId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'exclusionFilterId' is not null or undefined
    if (exclusionFilterId === null || exclusionFilterId === undefined) {
      throw new RequiredError(
        "exclusionFilterId",
        "deleteApplicationSecurityWafExclusionFilter"
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/remote_config/products/asm/waf/exclusion_filters/{exclusion_filter_id}".replace(
        "{exclusion_filter_id}",
        encodeURIComponent(String(exclusionFilterId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer(
        "v2.ApplicationSecurityApi.deleteApplicationSecurityWafExclusionFilter"
      )
      .makeRequestContext(localVarPath, HttpMethod.DELETE);
    requestContext.setHeaderParam("Accept", "*/*");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async deleteApplicationSecurityWafPolicy(
    policyId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'policyId' is not null or undefined
    if (policyId === null || policyId === undefined) {
      throw new RequiredError("policyId", "deleteApplicationSecurityWafPolicy");
    }

    // Path Params
    const localVarPath =
      "/api/v2/remote_config/products/asm/waf/policies/{policy_id}".replace(
        "{policy_id}",
        encodeURIComponent(String(policyId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ApplicationSecurityApi.deleteApplicationSecurityWafPolicy")
      .makeRequestContext(localVarPath, HttpMethod.DELETE);
    requestContext.setHeaderParam("Accept", "*/*");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getApplicationSecurityDataScanner(
    scannerId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'getApplicationSecurityDataScanner'");
    if (!_config.unstableOperations["v2.getApplicationSecurityDataScanner"]) {
      throw new Error(
        "Unstable operation 'getApplicationSecurityDataScanner' is disabled"
      );
    }

    // verify required parameter 'scannerId' is not null or undefined
    if (scannerId === null || scannerId === undefined) {
      throw new RequiredError("scannerId", "getApplicationSecurityDataScanner");
    }

    // Path Params
    const localVarPath =
      "/api/v2/security/application_security/data_scanners/{scanner_id}".replace(
        "{scanner_id}",
        encodeURIComponent(String(scannerId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ApplicationSecurityApi.getApplicationSecurityDataScanner")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getApplicationSecurityWafCustomRule(
    customRuleId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'customRuleId' is not null or undefined
    if (customRuleId === null || customRuleId === undefined) {
      throw new RequiredError(
        "customRuleId",
        "getApplicationSecurityWafCustomRule"
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/remote_config/products/asm/waf/custom_rules/{custom_rule_id}".replace(
        "{custom_rule_id}",
        encodeURIComponent(String(customRuleId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer(
        "v2.ApplicationSecurityApi.getApplicationSecurityWafCustomRule"
      )
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getApplicationSecurityWafExclusionFilter(
    exclusionFilterId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'exclusionFilterId' is not null or undefined
    if (exclusionFilterId === null || exclusionFilterId === undefined) {
      throw new RequiredError(
        "exclusionFilterId",
        "getApplicationSecurityWafExclusionFilter"
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/remote_config/products/asm/waf/exclusion_filters/{exclusion_filter_id}".replace(
        "{exclusion_filter_id}",
        encodeURIComponent(String(exclusionFilterId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer(
        "v2.ApplicationSecurityApi.getApplicationSecurityWafExclusionFilter"
      )
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getApplicationSecurityWafPolicy(
    policyId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'policyId' is not null or undefined
    if (policyId === null || policyId === undefined) {
      throw new RequiredError("policyId", "getApplicationSecurityWafPolicy");
    }

    // Path Params
    const localVarPath =
      "/api/v2/remote_config/products/asm/waf/policies/{policy_id}".replace(
        "{policy_id}",
        encodeURIComponent(String(policyId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ApplicationSecurityApi.getApplicationSecurityWafPolicy")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getAsmServiceByName(
    serviceFilter: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'getAsmServiceByName'");
    if (!_config.unstableOperations["v2.getAsmServiceByName"]) {
      throw new Error("Unstable operation 'getAsmServiceByName' is disabled");
    }

    // verify required parameter 'serviceFilter' is not null or undefined
    if (serviceFilter === null || serviceFilter === undefined) {
      throw new RequiredError("serviceFilter", "getAsmServiceByName");
    }

    // Path Params
    const localVarPath =
      "/api/v2/security/asm/services/{service_filter}".replace(
        "{service_filter}",
        encodeURIComponent(String(serviceFilter))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ApplicationSecurityApi.getAsmServiceByName")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listApplicationSecurityDataScanners(
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn(
      "Using unstable operation 'listApplicationSecurityDataScanners'"
    );
    if (!_config.unstableOperations["v2.listApplicationSecurityDataScanners"]) {
      throw new Error(
        "Unstable operation 'listApplicationSecurityDataScanners' is disabled"
      );
    }

    // Path Params
    const localVarPath = "/api/v2/security/application_security/data_scanners";

    // Make Request Context
    const requestContext = _config
      .getServer(
        "v2.ApplicationSecurityApi.listApplicationSecurityDataScanners"
      )
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listApplicationSecurityWAFCustomRules(
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/remote_config/products/asm/waf/custom_rules";

    // Make Request Context
    const requestContext = _config
      .getServer(
        "v2.ApplicationSecurityApi.listApplicationSecurityWAFCustomRules"
      )
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listApplicationSecurityWafExclusionFilters(
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath =
      "/api/v2/remote_config/products/asm/waf/exclusion_filters";

    // Make Request Context
    const requestContext = _config
      .getServer(
        "v2.ApplicationSecurityApi.listApplicationSecurityWafExclusionFilters"
      )
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listApplicationSecurityWAFPolicies(
    filterEnv?: string,
    filterService?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/remote_config/products/asm/waf/policies";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ApplicationSecurityApi.listApplicationSecurityWAFPolicies")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (filterEnv !== undefined) {
      requestContext.setQueryParam(
        "filter[env]",
        ObjectSerializer.serialize(filterEnv, "string", ""),
        ""
      );
    }
    if (filterService !== undefined) {
      requestContext.setQueryParam(
        "filter[service]",
        ObjectSerializer.serialize(filterService, "string", ""),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async updateApplicationSecurityDataScanner(
    scannerId: string,
    body: ApplicationSecurityDataScannerUpdateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn(
      "Using unstable operation 'updateApplicationSecurityDataScanner'"
    );
    if (
      !_config.unstableOperations["v2.updateApplicationSecurityDataScanner"]
    ) {
      throw new Error(
        "Unstable operation 'updateApplicationSecurityDataScanner' is disabled"
      );
    }

    // verify required parameter 'scannerId' is not null or undefined
    if (scannerId === null || scannerId === undefined) {
      throw new RequiredError(
        "scannerId",
        "updateApplicationSecurityDataScanner"
      );
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateApplicationSecurityDataScanner");
    }

    // Path Params
    const localVarPath =
      "/api/v2/security/application_security/data_scanners/{scanner_id}".replace(
        "{scanner_id}",
        encodeURIComponent(String(scannerId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer(
        "v2.ApplicationSecurityApi.updateApplicationSecurityDataScanner"
      )
      .makeRequestContext(localVarPath, HttpMethod.PUT);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "ApplicationSecurityDataScannerUpdateRequest",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async updateApplicationSecurityWafCustomRule(
    customRuleId: string,
    body: ApplicationSecurityWafCustomRuleUpdateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'customRuleId' is not null or undefined
    if (customRuleId === null || customRuleId === undefined) {
      throw new RequiredError(
        "customRuleId",
        "updateApplicationSecurityWafCustomRule"
      );
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateApplicationSecurityWafCustomRule");
    }

    // Path Params
    const localVarPath =
      "/api/v2/remote_config/products/asm/waf/custom_rules/{custom_rule_id}".replace(
        "{custom_rule_id}",
        encodeURIComponent(String(customRuleId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer(
        "v2.ApplicationSecurityApi.updateApplicationSecurityWafCustomRule"
      )
      .makeRequestContext(localVarPath, HttpMethod.PUT);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "ApplicationSecurityWafCustomRuleUpdateRequest",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async updateApplicationSecurityWafExclusionFilter(
    exclusionFilterId: string,
    body: ApplicationSecurityWafExclusionFilterUpdateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'exclusionFilterId' is not null or undefined
    if (exclusionFilterId === null || exclusionFilterId === undefined) {
      throw new RequiredError(
        "exclusionFilterId",
        "updateApplicationSecurityWafExclusionFilter"
      );
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError(
        "body",
        "updateApplicationSecurityWafExclusionFilter"
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/remote_config/products/asm/waf/exclusion_filters/{exclusion_filter_id}".replace(
        "{exclusion_filter_id}",
        encodeURIComponent(String(exclusionFilterId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer(
        "v2.ApplicationSecurityApi.updateApplicationSecurityWafExclusionFilter"
      )
      .makeRequestContext(localVarPath, HttpMethod.PUT);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "ApplicationSecurityWafExclusionFilterUpdateRequest",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async updateApplicationSecurityWafPolicy(
    policyId: string,
    body: ApplicationSecurityPolicyUpdateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'policyId' is not null or undefined
    if (policyId === null || policyId === undefined) {
      throw new RequiredError("policyId", "updateApplicationSecurityWafPolicy");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateApplicationSecurityWafPolicy");
    }

    // Path Params
    const localVarPath =
      "/api/v2/remote_config/products/asm/waf/policies/{policy_id}".replace(
        "{policy_id}",
        encodeURIComponent(String(policyId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ApplicationSecurityApi.updateApplicationSecurityWafPolicy")
      .makeRequestContext(localVarPath, HttpMethod.PUT);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "ApplicationSecurityPolicyUpdateRequest",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }
}

export class ApplicationSecurityApiResponseProcessor {
  private configuration?: Configuration;

  public constructor(configuration?: Configuration) {
    this.configuration = configuration;
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createApplicationSecurityDataScanner
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createApplicationSecurityDataScanner(
    response: ResponseContext
  ): Promise<ApplicationSecurityDataScannerResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: ApplicationSecurityDataScannerResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityDataScannerResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityDataScannerResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ApplicationSecurityDataScannerResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityDataScannerResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityDataScannerResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createApplicationSecurityWafCustomRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createApplicationSecurityWafCustomRule(
    response: ResponseContext
  ): Promise<ApplicationSecurityWafCustomRuleResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: ApplicationSecurityWafCustomRuleResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityWafCustomRuleResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityWafCustomRuleResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ApplicationSecurityWafCustomRuleResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityWafCustomRuleResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityWafCustomRuleResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createApplicationSecurityWafExclusionFilter
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createApplicationSecurityWafExclusionFilter(
    response: ResponseContext
  ): Promise<ApplicationSecurityWafExclusionFilterResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ApplicationSecurityWafExclusionFilterResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityWafExclusionFilterResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityWafExclusionFilterResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ApplicationSecurityWafExclusionFilterResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityWafExclusionFilterResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityWafExclusionFilterResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createApplicationSecurityWafPolicy
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createApplicationSecurityWafPolicy(
    response: ResponseContext
  ): Promise<ApplicationSecurityPolicyResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: ApplicationSecurityPolicyResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityPolicyResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityPolicyResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ApplicationSecurityPolicyResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityPolicyResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityPolicyResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to deleteApplicationSecurityDataScanner
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteApplicationSecurityDataScanner(
    response: ResponseContext
  ): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      return;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to deleteApplicationSecurityWafCustomRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteApplicationSecurityWafCustomRule(
    response: ResponseContext
  ): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      return;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to deleteApplicationSecurityWafExclusionFilter
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteApplicationSecurityWafExclusionFilter(
    response: ResponseContext
  ): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      return;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to deleteApplicationSecurityWafPolicy
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteApplicationSecurityWafPolicy(
    response: ResponseContext
  ): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      return;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getApplicationSecurityDataScanner
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getApplicationSecurityDataScanner(
    response: ResponseContext
  ): Promise<ApplicationSecurityDataScannerResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ApplicationSecurityDataScannerResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityDataScannerResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityDataScannerResponse;
      return body;
    }
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 404 || response.httpStatusCode === 429) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ApplicationSecurityDataScannerResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityDataScannerResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityDataScannerResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getApplicationSecurityWafCustomRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getApplicationSecurityWafCustomRule(
    response: ResponseContext
  ): Promise<ApplicationSecurityWafCustomRuleResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ApplicationSecurityWafCustomRuleResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityWafCustomRuleResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityWafCustomRuleResponse;
      return body;
    }
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 404 || response.httpStatusCode === 429) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ApplicationSecurityWafCustomRuleResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityWafCustomRuleResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityWafCustomRuleResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getApplicationSecurityWafExclusionFilter
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getApplicationSecurityWafExclusionFilter(
    response: ResponseContext
  ): Promise<ApplicationSecurityWafExclusionFilterResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ApplicationSecurityWafExclusionFilterResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityWafExclusionFilterResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityWafExclusionFilterResponse;
      return body;
    }
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 404 || response.httpStatusCode === 429) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ApplicationSecurityWafExclusionFilterResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityWafExclusionFilterResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityWafExclusionFilterResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getApplicationSecurityWafPolicy
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getApplicationSecurityWafPolicy(
    response: ResponseContext
  ): Promise<ApplicationSecurityPolicyResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ApplicationSecurityPolicyResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityPolicyResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityPolicyResponse;
      return body;
    }
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 404 || response.httpStatusCode === 429) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ApplicationSecurityPolicyResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityPolicyResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityPolicyResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getAsmServiceByName
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getAsmServiceByName(
    response: ResponseContext
  ): Promise<ApplicationSecurityServicesResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ApplicationSecurityServicesResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityServicesResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityServicesResponse;
      return body;
    }
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 429) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ApplicationSecurityServicesResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityServicesResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityServicesResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listApplicationSecurityDataScanners
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listApplicationSecurityDataScanners(
    response: ResponseContext
  ): Promise<ApplicationSecurityDataScannersResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ApplicationSecurityDataScannersResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityDataScannersResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityDataScannersResponse;
      return body;
    }
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 429) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ApplicationSecurityDataScannersResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityDataScannersResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityDataScannersResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listApplicationSecurityWAFCustomRules
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listApplicationSecurityWAFCustomRules(
    response: ResponseContext
  ): Promise<ApplicationSecurityWafCustomRuleListResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ApplicationSecurityWafCustomRuleListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityWafCustomRuleListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityWafCustomRuleListResponse;
      return body;
    }
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 429) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ApplicationSecurityWafCustomRuleListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityWafCustomRuleListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityWafCustomRuleListResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listApplicationSecurityWafExclusionFilters
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listApplicationSecurityWafExclusionFilters(
    response: ResponseContext
  ): Promise<ApplicationSecurityWafExclusionFiltersResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ApplicationSecurityWafExclusionFiltersResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityWafExclusionFiltersResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityWafExclusionFiltersResponse;
      return body;
    }
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 429) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ApplicationSecurityWafExclusionFiltersResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityWafExclusionFiltersResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityWafExclusionFiltersResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listApplicationSecurityWAFPolicies
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listApplicationSecurityWAFPolicies(
    response: ResponseContext
  ): Promise<ApplicationSecurityPolicyListResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ApplicationSecurityPolicyListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityPolicyListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityPolicyListResponse;
      return body;
    }
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 429) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ApplicationSecurityPolicyListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityPolicyListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityPolicyListResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to updateApplicationSecurityDataScanner
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateApplicationSecurityDataScanner(
    response: ResponseContext
  ): Promise<ApplicationSecurityDataScannerResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ApplicationSecurityDataScannerResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityDataScannerResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityDataScannerResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ApplicationSecurityDataScannerResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityDataScannerResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityDataScannerResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to updateApplicationSecurityWafCustomRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateApplicationSecurityWafCustomRule(
    response: ResponseContext
  ): Promise<ApplicationSecurityWafCustomRuleResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ApplicationSecurityWafCustomRuleResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityWafCustomRuleResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityWafCustomRuleResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ApplicationSecurityWafCustomRuleResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityWafCustomRuleResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityWafCustomRuleResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to updateApplicationSecurityWafExclusionFilter
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateApplicationSecurityWafExclusionFilter(
    response: ResponseContext
  ): Promise<ApplicationSecurityWafExclusionFilterResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ApplicationSecurityWafExclusionFilterResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityWafExclusionFilterResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityWafExclusionFilterResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ApplicationSecurityWafExclusionFilterResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityWafExclusionFilterResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityWafExclusionFilterResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to updateApplicationSecurityWafPolicy
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateApplicationSecurityWafPolicy(
    response: ResponseContext
  ): Promise<ApplicationSecurityPolicyResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ApplicationSecurityPolicyResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityPolicyResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityPolicyResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ApplicationSecurityPolicyResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ApplicationSecurityPolicyResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ApplicationSecurityPolicyResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }
}

export interface ApplicationSecurityApiCreateApplicationSecurityDataScannerRequest {
  /**
   * The definition of the new custom API data scanner.
   * @type ApplicationSecurityDataScannerCreateRequest
   */
  body: ApplicationSecurityDataScannerCreateRequest;
}

export interface ApplicationSecurityApiCreateApplicationSecurityWafCustomRuleRequest {
  /**
   * The definition of the new WAF Custom Rule.
   * @type ApplicationSecurityWafCustomRuleCreateRequest
   */
  body: ApplicationSecurityWafCustomRuleCreateRequest;
}

export interface ApplicationSecurityApiCreateApplicationSecurityWafExclusionFilterRequest {
  /**
   * The definition of the new WAF exclusion filter.
   * @type ApplicationSecurityWafExclusionFilterCreateRequest
   */
  body: ApplicationSecurityWafExclusionFilterCreateRequest;
}

export interface ApplicationSecurityApiCreateApplicationSecurityWafPolicyRequest {
  /**
   * The new WAF policy.
   * @type ApplicationSecurityPolicyCreateRequest
   */
  body: ApplicationSecurityPolicyCreateRequest;
}

export interface ApplicationSecurityApiDeleteApplicationSecurityDataScannerRequest {
  /**
   * The identifier of the API data scanner.
   * @type string
   */
  scannerId: string;
}

export interface ApplicationSecurityApiDeleteApplicationSecurityWafCustomRuleRequest {
  /**
   * The ID of the custom rule.
   * @type string
   */
  customRuleId: string;
}

export interface ApplicationSecurityApiDeleteApplicationSecurityWafExclusionFilterRequest {
  /**
   * The identifier of the WAF exclusion filter.
   * @type string
   */
  exclusionFilterId: string;
}

export interface ApplicationSecurityApiDeleteApplicationSecurityWafPolicyRequest {
  /**
   * The ID of the policy.
   * @type string
   */
  policyId: string;
}

export interface ApplicationSecurityApiGetApplicationSecurityDataScannerRequest {
  /**
   * The identifier of the API data scanner.
   * @type string
   */
  scannerId: string;
}

export interface ApplicationSecurityApiGetApplicationSecurityWafCustomRuleRequest {
  /**
   * The ID of the custom rule.
   * @type string
   */
  customRuleId: string;
}

export interface ApplicationSecurityApiGetApplicationSecurityWafExclusionFilterRequest {
  /**
   * The identifier of the WAF exclusion filter.
   * @type string
   */
  exclusionFilterId: string;
}

export interface ApplicationSecurityApiGetApplicationSecurityWafPolicyRequest {
  /**
   * The ID of the policy.
   * @type string
   */
  policyId: string;
}

export interface ApplicationSecurityApiGetAsmServiceByNameRequest {
  /**
   * The name of the service to retrieve Application Security details for.
   * Returns all matching services across environments.
   * @type string
   */
  serviceFilter: string;
}

export interface ApplicationSecurityApiListApplicationSecurityWAFPoliciesRequest {
  /**
   * Return only the WAF policy applied to this environment and service. Ignored unless `filter[service]` is also set.
   * @type string
   */
  filterEnv?: string;
  /**
   * Return only the WAF policy applied to this environment and service. Ignored unless `filter[env]` is also set.
   * @type string
   */
  filterService?: string;
}

export interface ApplicationSecurityApiUpdateApplicationSecurityDataScannerRequest {
  /**
   * The identifier of the API data scanner.
   * @type string
   */
  scannerId: string;
  /**
   * The API data scanner attributes that replace the current ones.
   * @type ApplicationSecurityDataScannerUpdateRequest
   */
  body: ApplicationSecurityDataScannerUpdateRequest;
}

export interface ApplicationSecurityApiUpdateApplicationSecurityWafCustomRuleRequest {
  /**
   * The ID of the custom rule.
   * @type string
   */
  customRuleId: string;
  /**
   * New definition of the WAF Custom Rule.
   * @type ApplicationSecurityWafCustomRuleUpdateRequest
   */
  body: ApplicationSecurityWafCustomRuleUpdateRequest;
}

export interface ApplicationSecurityApiUpdateApplicationSecurityWafExclusionFilterRequest {
  /**
   * The identifier of the WAF exclusion filter.
   * @type string
   */
  exclusionFilterId: string;
  /**
   * The exclusion filter to update.
   * @type ApplicationSecurityWafExclusionFilterUpdateRequest
   */
  body: ApplicationSecurityWafExclusionFilterUpdateRequest;
}

export interface ApplicationSecurityApiUpdateApplicationSecurityWafPolicyRequest {
  /**
   * The ID of the policy.
   * @type string
   */
  policyId: string;
  /**
   * New WAF policy.
   * @type ApplicationSecurityPolicyUpdateRequest
   */
  body: ApplicationSecurityPolicyUpdateRequest;
}

export class ApplicationSecurityApi {
  private requestFactory: ApplicationSecurityApiRequestFactory;
  private responseProcessor: ApplicationSecurityApiResponseProcessor;
  private configuration: Configuration;

  public constructor(
    configuration: Configuration,
    requestFactory?: ApplicationSecurityApiRequestFactory,
    responseProcessor?: ApplicationSecurityApiResponseProcessor
  ) {
    this.configuration = configuration;
    this.requestFactory =
      requestFactory || new ApplicationSecurityApiRequestFactory(configuration);
    this.responseProcessor =
      responseProcessor ||
      new ApplicationSecurityApiResponseProcessor(configuration);
  }

  /**
   * Create a custom sensitive data scanner for the API endpoints of the organization.
   * The server generates the scanner ID. New scanners start enabled.
   * The scanner needs a `name`, `tags` with `category` and `type`, and at least one of `key` or `value`.
   * @param param The request object
   */
  public createApplicationSecurityDataScanner(
    param: ApplicationSecurityApiCreateApplicationSecurityDataScannerRequest,
    options?: Configuration
  ): Promise<ApplicationSecurityDataScannerResponse> {
    const requestContextPromise =
      this.requestFactory.createApplicationSecurityDataScanner(
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createApplicationSecurityDataScanner(
            responseContext
          );
        });
    });
  }

  /**
   * Create a new WAF custom rule with the given parameters.
   * The server generates the rule ID; any `id` sent in the request is ignored.
   * If another rule has the same name, the new rule is renamed to `<name> - N`.
   * Making a `business_logic` rule blocking returns a 403.
   * @param param The request object
   */
  public createApplicationSecurityWafCustomRule(
    param: ApplicationSecurityApiCreateApplicationSecurityWafCustomRuleRequest,
    options?: Configuration
  ): Promise<ApplicationSecurityWafCustomRuleResponse> {
    const requestContextPromise =
      this.requestFactory.createApplicationSecurityWafCustomRule(
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createApplicationSecurityWafCustomRule(
            responseContext
          );
        });
    });
  }

  /**
   * Create a new WAF exclusion filter with the given parameters.
   * The server generates the exclusion filter ID; any `id` sent in the request is ignored.
   *
   * A request matched by an exclusion filter will be ignored by the Application Security WAF product.
   * Go to https://app.datadoghq.com/security/appsec/passlist to review existing exclusion filters (also called passlist entries).
   * @param param The request object
   */
  public createApplicationSecurityWafExclusionFilter(
    param: ApplicationSecurityApiCreateApplicationSecurityWafExclusionFilterRequest,
    options?: Configuration
  ): Promise<ApplicationSecurityWafExclusionFilterResponse> {
    const requestContextPromise =
      this.requestFactory.createApplicationSecurityWafExclusionFilter(
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createApplicationSecurityWafExclusionFilter(
            responseContext
          );
        });
    });
  }

  /**
   * Create a new WAF policy. The server generates the policy ID; any `id` sent in the request is ignored.
   * Set `basedOn` to clone an existing policy.
   * @param param The request object
   */
  public createApplicationSecurityWafPolicy(
    param: ApplicationSecurityApiCreateApplicationSecurityWafPolicyRequest,
    options?: Configuration
  ): Promise<ApplicationSecurityPolicyResponse> {
    const requestContextPromise =
      this.requestFactory.createApplicationSecurityWafPolicy(
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createApplicationSecurityWafPolicy(
            responseContext
          );
        });
    });
  }

  /**
   * Delete a custom API data scanner by its identifier.
   * Datadog default scanners can't be deleted: the request returns `400`. Turn a default scanner off with
   * `UpdateApplicationSecurityDataScanner` and `is_enabled` set to `false` instead.
   * An unknown identifier returns `404`.
   * @param param The request object
   */
  public deleteApplicationSecurityDataScanner(
    param: ApplicationSecurityApiDeleteApplicationSecurityDataScannerRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise =
      this.requestFactory.deleteApplicationSecurityDataScanner(
        param.scannerId,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteApplicationSecurityDataScanner(
            responseContext
          );
        });
    });
  }

  /**
   * Delete a specific WAF custom rule.
   * @param param The request object
   */
  public deleteApplicationSecurityWafCustomRule(
    param: ApplicationSecurityApiDeleteApplicationSecurityWafCustomRuleRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise =
      this.requestFactory.deleteApplicationSecurityWafCustomRule(
        param.customRuleId,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteApplicationSecurityWafCustomRule(
            responseContext
          );
        });
    });
  }

  /**
   * Delete a specific WAF exclusion filter using its identifier.
   * @param param The request object
   */
  public deleteApplicationSecurityWafExclusionFilter(
    param: ApplicationSecurityApiDeleteApplicationSecurityWafExclusionFilterRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise =
      this.requestFactory.deleteApplicationSecurityWafExclusionFilter(
        param.exclusionFilterId,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteApplicationSecurityWafExclusionFilter(
            responseContext
          );
        });
    });
  }

  /**
   * Delete a specific WAF policy.
   * @param param The request object
   */
  public deleteApplicationSecurityWafPolicy(
    param: ApplicationSecurityApiDeleteApplicationSecurityWafPolicyRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise =
      this.requestFactory.deleteApplicationSecurityWafPolicy(
        param.policyId,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteApplicationSecurityWafPolicy(
            responseContext
          );
        });
    });
  }

  /**
   * Get one API data scanner, default or custom, by its identifier.
   * An unknown identifier returns `404`.
   * @param param The request object
   */
  public getApplicationSecurityDataScanner(
    param: ApplicationSecurityApiGetApplicationSecurityDataScannerRequest,
    options?: Configuration
  ): Promise<ApplicationSecurityDataScannerResponse> {
    const requestContextPromise =
      this.requestFactory.getApplicationSecurityDataScanner(
        param.scannerId,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getApplicationSecurityDataScanner(
            responseContext
          );
        });
    });
  }

  /**
   * Retrieve a WAF custom rule by ID.
   * @param param The request object
   */
  public getApplicationSecurityWafCustomRule(
    param: ApplicationSecurityApiGetApplicationSecurityWafCustomRuleRequest,
    options?: Configuration
  ): Promise<ApplicationSecurityWafCustomRuleResponse> {
    const requestContextPromise =
      this.requestFactory.getApplicationSecurityWafCustomRule(
        param.customRuleId,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getApplicationSecurityWafCustomRule(
            responseContext
          );
        });
    });
  }

  /**
   * Retrieve a specific WAF exclusion filter using its identifier.
   * @param param The request object
   */
  public getApplicationSecurityWafExclusionFilter(
    param: ApplicationSecurityApiGetApplicationSecurityWafExclusionFilterRequest,
    options?: Configuration
  ): Promise<ApplicationSecurityWafExclusionFilterResponse> {
    const requestContextPromise =
      this.requestFactory.getApplicationSecurityWafExclusionFilter(
        param.exclusionFilterId,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getApplicationSecurityWafExclusionFilter(
            responseContext
          );
        });
    });
  }

  /**
   * Retrieve a WAF policy by ID.
   * @param param The request object
   */
  public getApplicationSecurityWafPolicy(
    param: ApplicationSecurityApiGetApplicationSecurityWafPolicyRequest,
    options?: Configuration
  ): Promise<ApplicationSecurityPolicyResponse> {
    const requestContextPromise =
      this.requestFactory.getApplicationSecurityWafPolicy(
        param.policyId,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getApplicationSecurityWafPolicy(
            responseContext
          );
        });
    });
  }

  /**
   * Retrieve Application Security details for services matching the given name.
   * Returns Application Security activation, compatibility, and product enablement
   * information for each matching `(service, environment)` pair, along with a count
   * of services that have Application Security Management (Threats) enabled.
   * @param param The request object
   */
  public getAsmServiceByName(
    param: ApplicationSecurityApiGetAsmServiceByNameRequest,
    options?: Configuration
  ): Promise<ApplicationSecurityServicesResponse> {
    const requestContextPromise = this.requestFactory.getAsmServiceByName(
      param.serviceFilter,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getAsmServiceByName(responseContext);
        });
    });
  }

  /**
   * List every sensitive data scanner applied to the API endpoints of the organization: the Datadog default
   * scanners, with the organization's changes, then the organization's custom scanners.
   *
   * The list is complete. It is not paginated and accepts no pagination parameters: one response always holds
   * every scanner of the organization.
   * @param param The request object
   */
  public listApplicationSecurityDataScanners(
    options?: Configuration
  ): Promise<ApplicationSecurityDataScannersResponse> {
    const requestContextPromise =
      this.requestFactory.listApplicationSecurityDataScanners(options);
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listApplicationSecurityDataScanners(
            responseContext
          );
        });
    });
  }

  /**
   * Retrieve a list of WAF custom rule.
   * @param param The request object
   */
  public listApplicationSecurityWAFCustomRules(
    options?: Configuration
  ): Promise<ApplicationSecurityWafCustomRuleListResponse> {
    const requestContextPromise =
      this.requestFactory.listApplicationSecurityWAFCustomRules(options);
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listApplicationSecurityWAFCustomRules(
            responseContext
          );
        });
    });
  }

  /**
   * Retrieve a list of WAF exclusion filters.
   * @param param The request object
   */
  public listApplicationSecurityWafExclusionFilters(
    options?: Configuration
  ): Promise<ApplicationSecurityWafExclusionFiltersResponse> {
    const requestContextPromise =
      this.requestFactory.listApplicationSecurityWafExclusionFilters(options);
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listApplicationSecurityWafExclusionFilters(
            responseContext
          );
        });
    });
  }

  /**
   * Retrieve a list of WAF policies.
   * @param param The request object
   */
  public listApplicationSecurityWAFPolicies(
    param: ApplicationSecurityApiListApplicationSecurityWAFPoliciesRequest = {},
    options?: Configuration
  ): Promise<ApplicationSecurityPolicyListResponse> {
    const requestContextPromise =
      this.requestFactory.listApplicationSecurityWAFPolicies(
        param.filterEnv,
        param.filterService,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listApplicationSecurityWAFPolicies(
            responseContext
          );
        });
    });
  }

  /**
   * Replace an API data scanner by its identifier.
   *
   * For a custom scanner, every attribute is replaced, so send the full scanner: `name`, `tags` with `category`
   * and `type`, at least one of `key` or `value`, and `is_enabled`.
   * For a Datadog default scanner, only `is_enabled` is applied: use it to turn the scanner on or off.
   * The other attributes are ignored.
   *
   * `is_enabled` is always required, so a missing field never turns a scanner off.
   * An unknown identifier returns `404`.
   * @param param The request object
   */
  public updateApplicationSecurityDataScanner(
    param: ApplicationSecurityApiUpdateApplicationSecurityDataScannerRequest,
    options?: Configuration
  ): Promise<ApplicationSecurityDataScannerResponse> {
    const requestContextPromise =
      this.requestFactory.updateApplicationSecurityDataScanner(
        param.scannerId,
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateApplicationSecurityDataScanner(
            responseContext
          );
        });
    });
  }

  /**
   * Update a specific WAF custom Rule.
   * Returns the Custom Rule object when the request is successful.
   * If no custom rule has the given ID, the rule is created with that ID.
   * Creating it this way with an unknown policy identifier returns a 404.
   * Making a `business_logic` rule blocking returns a 403.
   * @param param The request object
   */
  public updateApplicationSecurityWafCustomRule(
    param: ApplicationSecurityApiUpdateApplicationSecurityWafCustomRuleRequest,
    options?: Configuration
  ): Promise<ApplicationSecurityWafCustomRuleResponse> {
    const requestContextPromise =
      this.requestFactory.updateApplicationSecurityWafCustomRule(
        param.customRuleId,
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateApplicationSecurityWafCustomRule(
            responseContext
          );
        });
    });
  }

  /**
   * Update a specific WAF exclusion filter using its identifier.
   * The request body replaces the whole exclusion filter: attributes left out are cleared, and the identifier
   * in the path is used instead of `data.id`. The creation metadata is kept.
   * Returns the exclusion filter object when the request is successful.
   * @param param The request object
   */
  public updateApplicationSecurityWafExclusionFilter(
    param: ApplicationSecurityApiUpdateApplicationSecurityWafExclusionFilterRequest,
    options?: Configuration
  ): Promise<ApplicationSecurityWafExclusionFilterResponse> {
    const requestContextPromise =
      this.requestFactory.updateApplicationSecurityWafExclusionFilter(
        param.exclusionFilterId,
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateApplicationSecurityWafExclusionFilter(
            responseContext
          );
        });
    });
  }

  /**
   * Update a specific WAF policy.
   * Returns the policy object when the request is successful.
   * @param param The request object
   */
  public updateApplicationSecurityWafPolicy(
    param: ApplicationSecurityApiUpdateApplicationSecurityWafPolicyRequest,
    options?: Configuration
  ): Promise<ApplicationSecurityPolicyResponse> {
    const requestContextPromise =
      this.requestFactory.updateApplicationSecurityWafPolicy(
        param.policyId,
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateApplicationSecurityWafPolicy(
            responseContext
          );
        });
    });
  }
}
