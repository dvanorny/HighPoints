import { State } from '../types';

interface StateTooltipProps {
  state: State;
  position: { x: number; y: number };
}

const StateTooltip = ({ state, position }: StateTooltipProps) => (
  <div
    role="tooltip"
    className="pointer-events-none fixed z-10 w-44 -translate-x-1/2 rounded-lg bg-ink px-3 py-2 text-center text-sm text-white shadow-lg"
    style={{
      left: Math.max(96, Math.min(position.x, window.innerWidth - 96)),
      top: position.y < 80 ? position.y + 16 : position.y - 68,
    }}
  >
    <strong>{state.name}</strong>
    <div className="text-xs text-emerald-100">
      {state.visited ? state.visitDate || 'Visited' : 'Yet to visit'}
    </div>
  </div>
);

export default StateTooltip;
