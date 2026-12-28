import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight, Mountain, MapPin } from 'lucide-react';
import { usStates } from '../data/states';
import { stateDetailsData } from '../data/stateDetails';
import StateTooltip from './StateTooltip';

const visited = usStates.filter(state => state.visited)
  .sort((a, b) => Date.parse(b.visitDate ?? '') - Date.parse(a.visitDate ?? ''));

const labels: Record<string, [number, number]> = {
  AL: [648, 412], AK: [100, 518], AZ: [189, 365], AR: [552, 368],
  CA: [74, 272], CO: [317, 275], FL: [759, 474], GA: [713, 405],
  HI: [307, 549], ID: [203, 155], IL: [595, 255], IN: [650, 248],
  IA: [523, 212], KS: [445, 298], KY: [678, 293], LA: [545, 444],
  ME: [906, 87], MI: [668, 171], MN: [507, 129], MS: [594, 417],
  MO: [549, 291], MT: [290, 93], NE: [430, 225], NV: [139, 244],
  NM: [299, 379], NY: [816, 154], NC: [779, 320], ND: [419, 85],
  OH: [708, 233], OK: [465, 363], OR: [93, 129], PA: [791, 206],
  SC: [751, 365], SD: [420, 157], TN: [659, 338], TX: [420, 457],
  UT: [219, 266], VA: [786, 278], WA: [116, 61], WV: [737, 268],
  WI: [579, 150], WY: [296, 184],
};

const USMap = () => {
  const navigate = useNavigate();
  const [active, setActive] = useState<{ code: string; x: number; y: number } | null>(null);

  return (
    <>
      <section className="hero">
        <div className="page-width">
          <p className="eyebrow">A father &amp; son journey</p>
          <h1>U.S. High Points</h1>
          <p className="hero-copy">Exploring the highest point in each of the 50 states.</p>
        </div>
      </section>

      <div className="page-width grid gap-6 py-8 lg:grid-cols-[minmax(0,1fr)_350px] lg:py-10">
        <section className="panel map-panel">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2>Explore the map</h2>
            <div className="legend">
              <span><i className="bg-pine" />Visited</span>
              <span><i className="bg-mist" />Yet to visit</span>
            </div>
          </div>
          <svg viewBox="0 0 959 593" className="state-map" aria-label="United States high points">
            {usStates.map(state => {
              const label = labels[state.code];
              return (
                <Link
                  key={state.code}
                  to={'/state/' + state.code}
                  aria-label={state.name + (state.visited ? ', visited' : ', yet to visit')}
                  className={state.visited ? 'visited' : ''}
                  onMouseMove={event => setActive({ code: state.code, x: event.clientX, y: event.clientY })}
                  onMouseLeave={() => setActive(null)}
                  onFocus={event => {
                    const bounds = event.currentTarget.getBoundingClientRect();
                    setActive({ code: state.code, x: bounds.left + bounds.width / 2, y: bounds.top });
                  }}
                  onBlur={() => setActive(null)}
                >
                  <path d={state.path} />
                  {label && <text x={label[0]} y={label[1]} aria-hidden>{state.code}</text>}
                </Link>
              );
            })}
          </svg>
          {active && (
            <StateTooltip state={usStates.find(state => state.code === active.code)!} position={active} />
          )}
          <label className="relative block sm:hidden">
            <MapPin size={18} className="absolute left-3 top-3.5 text-pine" aria-hidden />
            <select
              className="w-full rounded-lg border border-line bg-white py-3 pl-10 text-sm"
              aria-label="Select a state"
              value=""
              onChange={event => navigate('/state/' + event.target.value)}
            >
              <option value="" disabled>Select a state</option>
              {usStates.map(state => <option key={state.code} value={state.code}>{state.name}</option>)}
            </select>
          </label>
        </section>

        <aside className="panel trip-panel">
          <div className="flex items-center gap-2.5">
            <Mountain size={23} className="text-pine" aria-hidden />
            <h2>Our progress</h2>
          </div>
          <div className="mt-4 flex items-baseline gap-2 text-sm text-muted">
            <strong className="text-4xl font-bold tracking-tight text-pine">{visited.length}</strong>
            <span>of {usStates.length} high points visited</span>
          </div>
          <progress aria-label="High points visited" value={visited.length} max={usStates.length} />
          <h3 className="mt-7 border-t border-line pt-6 text-lg font-bold tracking-tight">Visited high points</h3>
          <div className="mt-1 divide-y divide-line">
            {visited.map(state => {
              const trip = stateDetailsData[state.code];
              if (!trip) return null;
              return (
                <Link key={state.code} to={'/state/' + state.code} className="trip-row group">
                  <img src={trip.heroImage} alt="" className="h-14 w-16 rounded-lg object-cover" />
                  <div>
                    <h4 className="font-semibold group-hover:text-pine">{trip.tallPoint}</h4>
                    <p className="mt-1 text-sm text-muted">
                      {state.name} · {trip.information.elevation.toLocaleString('en-US')} ft
                    </p>
                  </div>
                  <ChevronRight size={18} className="ml-auto shrink-0 text-muted transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              );
            })}
          </div>
        </aside>
      </div>
    </>
  );
};

export default USMap;
