type TechnicalConnectorProps = {
  orientation?: "horizontal" | "vertical";
};

/** A quiet, conceptual connection between stages in Nova's diagrams. */
export default function TechnicalConnector({ orientation = "horizontal" }: TechnicalConnectorProps) {
  const horizontal = orientation === "horizontal";

  return (
    <span
      aria-hidden="true"
      className={`technical-connector relative block shrink-0 text-blue-700 ${horizontal ? "h-4 w-10" : "mx-auto h-10 w-4"}`}
    >
      {horizontal ? (
        <svg viewBox="0 0 48 16" className="h-full w-full" fill="none" focusable="false">
          <path d="M2 8H41" stroke="currentColor" strokeOpacity=".36" strokeWidth="1.25" />
          <path d="m36 3 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
        </svg>
      ) : (
        <svg viewBox="0 0 16 48" className="h-full w-full" fill="none" focusable="false">
          <path d="M8 2V41" stroke="currentColor" strokeOpacity=".36" strokeWidth="1.25" />
          <path d="m3 36 5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
        </svg>
      )}
      <span className={`technical-data-packet ${horizontal ? "technical-data-packet--horizontal" : "technical-data-packet--vertical"}`} />
    </span>
  );
}
