'use client';

import { useI18n } from '@/i18n/I18nProvider';
import { SERVICE_IDS } from '@/lib/site';
import { Falcao } from '@/components/arte/Falcao';

/** Faixa correndo que solta o visitante do palco. */
export function Faixa() {
  const { t } = useI18n();
  return (
    <div className="faixa relative z-10 -my-4 overflow-hidden bg-ember-500 py-5 text-white" aria-hidden="true">
      <div className="faixa-trilho flex w-max">
        {[0, 1].map((k) => (
          <ul key={k} className="flex shrink-0 items-center">
            {SERVICE_IDS.map((id) => (
              <li key={id} className="flex items-center whitespace-nowrap font-display text-3xl sm:text-[2.6rem]">
                {t.services.items[id].title}
                <Falcao contorno className="bater mx-7 h-11 w-auto sm:h-14" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
