import { WAYPOINTS } from '../itinerary';

/**
 * En-tête de section, au-dessus du contenu : le numéro d'étape puis le
 * titre. Le numéro porte `data-waypoint`, que la nav lit pour savoir où l'on
 * en est.
 */
const SectionHeading = ({ id, title }) => {
  const number = String(WAYPOINTS.findIndex((w) => w.id === id) + 1).padStart(2, '0');

  return (
    <div className="section-head">
      <span data-waypoint={id} className="font-mono text-xs text-accent tabular-nums">{number}</span>
      <h2 className="mt-3 text-[clamp(1.9rem,4vw,2.75rem)] font-medium leading-tight tracking-[-0.03em] text-ink">{title}</h2>
    </div>
  );
};

export default SectionHeading;
