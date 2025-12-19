import { useEffect, useState } from "react";
import { getDecks } from "../services/api";
import { DeckCard } from "../components/DeckCard";

export function Home() {
    const [decks, setDecks] = useState([]);

    useEffect(() => {
        getDecks("Standard").then(res => setDecks(res.data));
    }, []);

    return (
        <main className="p-6">
            <h2 className="text-2xl font-bold mb-6">
                Meta Atual - Standard
            </h2>

            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {decks.map(deck => (
                    <DeckCard key={deck.id} deck={deck} />
                ))}
            </div>
        </main>
    );
}