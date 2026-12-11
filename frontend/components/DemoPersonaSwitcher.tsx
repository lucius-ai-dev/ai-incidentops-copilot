"use client";

import { useEffect, useState } from "react";

import { DEMO_PERSONA_COOKIE, defaultDemoPersonaId, demoPersonas, personaById, personaIdFromCookie } from "@/lib/persona";
import { ArrowRight } from "lucide-react";

function enterPersona(id: string) {
  const persona = personaById(id);
  document.cookie = `${DEMO_PERSONA_COOKIE}=${persona.id}; path=/; max-age=2592000; SameSite=Lax`;
  // Reload the document so prefetched pages from the previous persona cannot be reused.
  // eslint-disable-next-line @next/next/no-location-assign-relative-destination
  window.location.assign(`/${persona.role}/dashboard`);
}

export function DemoEntryButtons() {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <button onClick={() => {
        const current = personaById(personaIdFromCookie(document.cookie));
        enterPersona(current.role === "requester" ? current.id : defaultDemoPersonaId);
      }} className="inline-flex items-center gap-2 rounded-md bg-cyan-600 px-5 py-3 text-sm font-semibold text-white shadow-soft hover:bg-cyan-700">
        用户报障端 <ArrowRight className="h-4 w-4" />
      </button>
      <button onClick={() => enterPersona("7")} className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm hover:bg-slate-50">
        管理后台 <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}

export function DemoPersonaSwitcher() {
  const [personaId, setPersonaId] = useState(defaultDemoPersonaId);

  useEffect(() => {
    setPersonaId(personaIdFromCookie(document.cookie));
  }, []);

  const persona = personaById(personaId);

  return (
    <div className="flex flex-wrap items-center justify-end gap-3">
      <div className="text-right">
        <p className="text-xs font-semibold text-slate-500">演示身份</p>
        <p className="text-sm font-semibold text-ink">
          {persona.label} · {persona.roleLabel}
        </p>
        <p className="hidden text-xs text-muted md:block">{persona.description}，不是生产级认证。</p>
      </div>
      <select
        aria-label="演示身份"
        value={personaId}
        onChange={(event) => enterPersona(event.target.value)}
        className="focus-ring rounded-md border border-line bg-white px-3 py-2 text-sm font-medium text-slate-700"
      >
        {demoPersonas.map((item) => (
          <option key={item.id} value={item.id}>
            {item.label}
          </option>
        ))}
      </select>
    </div>
  );
}
