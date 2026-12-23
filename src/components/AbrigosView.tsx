import {AlertTriangle, Building2, MapPin, Phone} from 'lucide-react';
import {
  BOTTLENECK_POINTS,
  FLOOD_AREAS,
  OFFICIAL_SHELTERS,
  type LocalProfile,
} from '../data/alerts';

interface AbrigosViewProps {
  profile: LocalProfile;
}

export function AbrigosView({profile}: AbrigosViewProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <p className="text-sm font-medium text-slate-600">
          Raposos/MG · Locais de apoio e cuidado
        </p>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Abrigos e áreas de atenção
        </h2>
      </div>

      {profile.bairro && (
        <div className="rounded-2xl border border-blue-200 bg-blue-50 px-5 py-4 text-slate-900">
          <p className="text-sm font-semibold text-[#0F3A6E]">
            Bairro salvo neste aparelho
          </p>
          <p className="mt-0.5 text-base font-bold">{profile.bairro}</p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Lista dos 5 Abrigos Oficiais */}
        <section
          aria-labelledby="abrigos-oficiais-heading"
          className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-7"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3
                id="abrigos-oficiais-heading"
                className="text-xl font-bold text-slate-900"
              >
                5 Abrigos Oficiais
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                3 Escolas Municipais · 2 Escolas Estaduais
              </p>
            </div>
            <Building2
              className="h-6 w-6 shrink-0 text-[#0F3A6E]"
              aria-hidden="true"
            />
          </div>

          <ul className="mt-5 divide-y divide-slate-200">
            {OFFICIAL_SHELTERS.map((shelter, index) => (
              <li key={shelter.id} className="py-4 first:pt-2 last:pb-1">
                <div className="flex items-start gap-3.5">
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-sm font-bold tabular-nums text-[#0F3A6E]"
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-base font-bold leading-snug text-slate-900">
                      {shelter.name}
                    </p>
                    <p className="mt-1 text-sm text-amber-900">
                      {shelter.note}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-5 border-t border-slate-200 pt-4">
            <a
              href="tel:199"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#0F3A6E] bg-white px-4 py-2.5 text-base font-semibold text-[#0F3A6E] transition-colors hover:bg-blue-50"
            >
              <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Confirmar abrigo aberto pelo 199</span>
            </a>
          </div>
        </section>

        {/* Áreas de Cheia e Pontos de Gargalo */}
        <div className="space-y-6 lg:col-span-5">
          <section
            aria-labelledby="areas-cheia-heading"
            className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
          >
            <div className="flex items-center justify-between gap-3">
              <h3
                id="areas-cheia-heading"
                className="text-xl font-bold text-slate-900"
              >
                Áreas de cheia
              </h3>
              <MapPin
                className="h-6 w-6 shrink-0 text-[#B91C1C]"
                aria-hidden="true"
              />
            </div>
            <p className="mt-1 text-sm text-slate-600">
              Regiões mais baixas onde a água pode chegar primeiro.
            </p>
            <ul className="mt-4 divide-y divide-slate-200">
              {FLOOD_AREAS.map((area) => {
                const isUserArea = profile.bairro.startsWith(area);
                return (
                  <li
                    key={area}
                    className="flex items-center justify-between gap-2 py-3 text-base font-semibold text-slate-900 first:pt-1 last:pb-1"
                  >
                    <span>{area}</span>
                    {isUserArea && (
                      <span className="text-xs font-bold text-[#0F3A6E]">
                        Seu bairro
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>

          <section
            aria-labelledby="gargalos-heading"
            className="rounded-2xl border border-amber-300 bg-amber-50 p-5 sm:p-6"
          >
            <div className="flex items-center justify-between gap-3">
              <h3
                id="gargalos-heading"
                className="text-xl font-bold text-amber-950"
              >
                Pontos de gargalo a evitar
              </h3>
              <AlertTriangle
                className="h-6 w-6 shrink-0 text-amber-800"
                aria-hidden="true"
              />
            </div>
            <p className="mt-1 text-sm text-amber-900">
              Evite passar a pé ou de carro quando estiver chovendo forte ou o rio estiver cheio.
            </p>
            <ul className="mt-4 divide-y divide-amber-200">
              {BOTTLENECK_POINTS.map((point) => {
                const isUserArea = profile.bairro.startsWith(point);
                return (
                  <li
                    key={point}
                    className="flex items-center justify-between gap-2 py-3 text-base font-semibold text-amber-950 first:pt-1 last:pb-1"
                  >
                    <span>{point}</span>
                    {isUserArea && (
                      <span className="text-xs font-bold text-[#0F3A6E]">
                        Seu bairro
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
