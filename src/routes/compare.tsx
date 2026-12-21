import { useContext, useState, useCallback, useEffect } from "react";
import { createFileRoute, Link, SearchParamError } from "@tanstack/react-router";
import { z } from 'zod'

import { AppStateContext, AppActionsContext } from "../app";

import { Region } from "../components/region";
import { Thresholds } from "../components/thresholds";

import { comparisonNote } from "../config/datasets";
import { iso3Codes } from "../config/isoCountries";

// Exact membership in the country allowlist: anything else supplied in the URL is rejected
// (renders CompareError); the defaults apply only when the parameter is absent.
const searchSchema = z.object({
  country1: z.enum(iso3Codes).default('NLD'),
  country2: z.enum(iso3Codes).default('BGD')
});

export const Route = createFileRoute("/compare")({
  component: CompareView,
  validateSearch: searchSchema,
  errorComponent: CompareError
});

// The route's error page catches every error on this route, so only blame the link when the
// search parameters actually failed validation; anything else is logged and reported as such.
function CompareError({ error }: { error: unknown }) {
  const invalidSearch = error instanceof SearchParamError;
  if (!invalidSearch) console.error(error);

  return (
    <div className="bg-[#1E1E1E] w-full flex flex-col items-center gap-3 pt-32 pb-15 text-white">
      <p>
        {invalidSearch
          ? "Unknown country in the comparison link."
          : "Something went wrong loading the comparison."}
      </p>
      <Link
        to="/compare"
        search={{ country1: "NLD", country2: "BGD" }}
        className="underline"
      >
        Open the default comparison
      </Link>
    </div>
  );
}

function CompareView() {
  const actions = useContext(AppActionsContext);
  const setView = actions?.setView;
  useEffect(() => {
    setView?.("Compare");
  }, [setView]);

  const [polygons, setPolygons] = useState<any>(null);

  const country1 = Route.useSearch().country1;
  const country2 = Route.useSearch().country2;

  useEffect(() => {
    fetch(`${import.meta.env.VITE_BASE}/GADM_ADMIN1.json`)
      .then((res) => res.json())
      .then((jsonRes) => setPolygons(jsonRes));
  }, []);

  // Each panel reports its current data max; both panels then share the joint max as their y-scale.
  const [maxes, setMaxes] = useState<Record<string, number>>({});
  const handleDataMax = useCallback((id: string, max: number) => {
    setMaxes((prev) => (prev[id] === max ? prev : { ...prev, [id]: max }));
  }, []);
  const values = Object.values(maxes);
  const sharedYMax = values.length ? Math.max(...values) : 0;

  return (
    <div className="bg-[#1E1E1E] w-full flex flex-col items-center pb-15">
      <div className="w-9/10 dark flex flex-col lg:flex-row gap-5 pt-32">
        <Region
          regionId="A"
          defaultIso3={country1}
          topojson={polygons}
          sharedYMax={sharedYMax}
          onDataMax={handleDataMax}
        />
        <Region
          regionId="B"
          defaultIso3={country2}
          topojson={polygons}
          sharedYMax={sharedYMax}
          onDataMax={handleDataMax}
        />
      </div>
      <Thresholds />
      <CompareNote />
    </div>
  );
}

function CompareNote() {
  const state = useContext(AppStateContext);
  const notes = comparisonNote(
    state.currentHazard,
    state.currentExposure,
    state.currentMeasure.id,
    state.currentThreshold.threshold,
  );

  if (!notes.length) return null;

  return (
    <div className="w-9/10 dark pt-10 text-left text-[#999999] text-[13px]">
      <div className="font-bold mb-1">Note:</div>
      <ol className="list-decimal list-inside flex flex-col gap-1">
        {notes.map((note, i) => (
          <li key={i}>{note}</li>
        ))}
      </ol>
    </div>
  );
}
