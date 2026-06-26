/* ============================================================
   一叶知秋 · 数智茶乡 — 公共 API 数据服务
   common_mccy.js

   接口约定：
   1. 默认 API 前缀为 /api/mccy，可通过 window.MCCY_API_CONFIG.apiBase 覆盖。
   2. 接口返回支持两种格式：
      - 直接返回业务数据
      - { code: 0, data: 业务数据 } 或 { data: 业务数据 }
   3. 若接口不可用，会自动回退到调用方传入的 fallback，避免页面白屏。

   可选配置示例：
   window.MCCY_API_CONFIG = {
     apiBase: 'https://your-domain.com/api/mccy',
     endpoints: {
       provinces: '/tea/provinces'
     },
     headers: { Authorization: 'Bearer xxx' },
     timeout: 8000
   };
   ============================================================ */

(function(global) {
  const DEFAULT_CONFIG = {
    apiBase: '/api/mccy',
    timeout: 8000,
    credentials: 'same-origin',
    headers: {},
    endpoints: {
      provinces: '/tea/provinces',
      teaTypes: '/tea/types',
      wordCloud: '/tea/word-cloud',
      tickers: '/tea/tickers',
      priceTrend: '/tea/price-trend',
      dimensionMetrics: '/tea/dimension-metrics'
    }
  };

  class DataService {
    constructor(config = {}) {
      const globalConfig = global.MCCY_API_CONFIG || {};
      this.config = {
        ...DEFAULT_CONFIG,
        ...globalConfig,
        ...config,
        headers: {
          ...DEFAULT_CONFIG.headers,
          ...(globalConfig.headers || {}),
          ...(config.headers || {})
        },
        endpoints: {
          ...DEFAULT_CONFIG.endpoints,
          ...(globalConfig.endpoints || {}),
          ...(config.endpoints || {})
        }
      };
    }

    async request(endpoint, options = {}) {
      const {
        method = 'GET',
        params,
        body,
        fallback = null,
        transform
      } = options;

      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), this.config.timeout);

      try {
        const url = this.buildUrl(endpoint, params);
        const response = await fetch(url, {
          method,
          credentials: this.config.credentials,
          headers: {
            'Accept': 'application/json',
            ...(body ? { 'Content-Type': 'application/json' } : {}),
            ...this.config.headers
          },
          body: body ? JSON.stringify(body) : undefined,
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const json = await response.json();
        const payload = this.unwrapResponse(json);
        return transform ? transform(payload) : payload;
      } catch (error) {
        console.warn('[DataService] API 请求失败，使用本地兜底数据：', endpoint, error);
        return fallback;
      } finally {
        clearTimeout(timer);
      }
    }

    buildUrl(endpoint, params) {
      const isAbsolute = /^https?:\/\//i.test(endpoint);
      const base = isAbsolute ? endpoint : `${this.config.apiBase.replace(/\/$/, '')}/${endpoint.replace(/^\//, '')}`;
      const url = new URL(base, global.location.origin);

      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined && value !== null && value !== '') {
            url.searchParams.set(key, value);
          }
        });
      }

      return url.toString();
    }

    unwrapResponse(json) {
      if (json && typeof json === 'object') {
        if (Object.prototype.hasOwnProperty.call(json, 'data')) return json.data;
        if (Object.prototype.hasOwnProperty.call(json, 'result')) return json.result;
        if (Object.prototype.hasOwnProperty.call(json, 'list')) return json.list;
      }
      return json;
    }

    normalizeProvinceData(payload) {
      if (!payload) return null;
      if (!Array.isArray(payload)) return payload;

      return payload.reduce((map, item) => {
        const name = item.name || item.province || item.provinceName;
        if (name) map[name] = { ...item, name };
        return map;
      }, {});
    }

    getProvinceData(fallback) {
      return this.request(this.config.endpoints.provinces, {
        fallback,
        transform: payload => this.normalizeProvinceData(payload) || fallback
      });
    }

    getTeaTypeData(fallback) {
      return this.request(this.config.endpoints.teaTypes, { fallback });
    }

    getWordCloudData(fallback) {
      return this.request(this.config.endpoints.wordCloud, { fallback });
    }

    getTickerData(season, fallback) {
      return this.request(this.config.endpoints.tickers, {
        params: { season },
        fallback
      });
    }

    getPriceTrendData(season, fallback) {
      return this.request(this.config.endpoints.priceTrend, {
        params: { season },
        fallback
      });
    }

    getDimensionMetrics(dimension, fallback) {
      return this.request(this.config.endpoints.dimensionMetrics, {
        params: { dimension },
        fallback
      });
    }
  }

  global.DataService = DataService;
  global.mccyDataService = new DataService();
})(window);
