export function DeckCard({ deck }) {
    return (
        <div className="bg-card rounded-2xl p-5 hover:scale-105 transition">
            <h2 className="text-lg font-bold">{deck.name}</h2>
            <p className="text-gray-400">{deck.archetype}</p>

            <div className="flex justify-between mt-3 text-sm">
                <span className="text-pink">{deck.format}</span>
                <span>Winrate: {deck.winrate}%</span>
            </div>
        </div>
    );
}