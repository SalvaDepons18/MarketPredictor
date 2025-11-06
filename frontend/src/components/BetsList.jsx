import MarketCard from "./BetCard/BetCard";

export default function MarketsList({ markets }) {
  if (!markets || markets.length === 0)
    return (
      <p className="text-center text-white">
        No hay apuestas creadas todavía.
      </p>
    );

  return (
    <div className="row justify-content-center g-4">
      {[...markets].reverse().map((addr) => (
        <MarketCard key={addr} address={addr} />
      ))}
    </div>
  );
}
