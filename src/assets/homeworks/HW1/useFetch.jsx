import { useEffect, useState, useCallback, useRef } from 'react';

export function useFetch(url, options) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setLoading] = useState(false);

  const { parse = 'json', ...fetchOptions } = options ?? {};
  const ctrlRef = useRef(null);

  const withParams = (baseUrl, params) => {
    if (!params || !Object.keys(params).length) return baseUrl;
    const qs = new URLSearchParams(params).toString();
    return baseUrl.includes('?') ? `${baseUrl}&${qs}` : `${baseUrl}?${qs}`;
  };

  const doFetch = useCallback(
    (override = {}) => {
      ctrlRef.current?.abort();
      const ctrl = new AbortController();
      ctrlRef.current = ctrl;

      const { params, parse: overrideParse, ...overrideFetchOpts } = override;

      setLoading(true);
      setError(null);

      const finalUrl = withParams(url, params);
      const finalParse = overrideParse ?? parse;

      fetch(finalUrl, {
        ...fetchOptions,
        ...overrideFetchOpts,
        signal: ctrl.signal,
      })
        .then(res => {
          if (!res.ok) throw new Error('Ошибка сети: ' + res.status);

          switch (finalParse) {
            case 'text':
              return res.text();
            case 'blob':
              return res.blob();
            case 'json':
            default:
              return res.json();
          }
        })
        .then(payload => setData(payload))
        .catch(err => {
          if (err.name !== 'AbortError') setError(err);
        })
        .finally(() => setLoading(false));

      return () => ctrl.abort();
    },
    [url, fetchOptions, parse]
  );

  useEffect(() => {
    if (!url) return;
    const cancel = doFetch();
    return cancel;
  }, [url, doFetch]);

  const refetch = useCallback(
    override => {
      return doFetch(override);
    },
    [doFetch]
  );

  return { data, error, isLoading, refetch };
}
