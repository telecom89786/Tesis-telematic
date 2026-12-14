import { useEffect, useState } from 'react';
import api from '../services/api.js';

export default function HealthPage() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    api
      .get('/health', { signal: controller.signal })
      .then(({ data }) => setHealth(data))
      .catch((requestError) => {
        if (requestError.code !== 'ERR_CANCELED') {
          setError(
            requestError.response?.data?.message ||
              'No se pudo conectar con la API. Comprueba que el backend esté iniciado.',
          );
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl items-center px-6 py-12">
      <section className="w-full rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
          Tesis · CRM odontológico
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
          Base del sistema
        </h1>
        <p className="mt-2 text-slate-600">
          La aplicación web está conectada a la infraestructura de la API.
        </p>

        <div className="mt-8 rounded-xl bg-slate-50 p-5" aria-live="polite">
          {loading && <p className="text-slate-600">Consultando estado de la API…</p>}
          {!loading && error && (
            <p className="text-sm text-red-700" role="alert">
              {error}
            </p>
          )}
          {!loading && health && (
            <dl className="space-y-3">
              <div>
                <dt className="text-sm text-slate-500">Estado de la API</dt>
                <dd className="mt-1 font-semibold text-emerald-700">{health.status}</dd>
              </div>
              <div>
                <dt className="text-sm text-slate-500">Última respuesta</dt>
                <dd className="mt-1 text-slate-800">
                  <time dateTime={health.timestamp}>
                    {new Date(health.timestamp).toLocaleString()}
                  </time>
                </dd>
              </div>
            </dl>
          )}
        </div>
      </section>
    </main>
  );
}
