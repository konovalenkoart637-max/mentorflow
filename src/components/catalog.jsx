import { useState } from "react";
import Card from "./card.jsx";
import { products } from "../data/products.js";

export default function Catalog({ onBuy }) {
    const [query, setQuery] = useState("");

    const normalizedQuery = query.trim().toLocaleLowerCase("uk-UA");
    const found = products.filter((item) =>
        item.title.toLocaleLowerCase("uk-UA").includes(normalizedQuery)
    );

    return (
        <section id="catalog" className="py-3" aria-labelledby="catalog-title">
            <h2 id="catalog-title" className="mb-3">Напрями IT-менторства</h2>

            <div className="catalog-tools mb-3">
                <label className="visually-hidden" htmlFor="catalog-search">
                    Пошук напрямку навчання
                </label>
                <input
                    id="catalog-search"
                    className="form-control search"
                    type="search"
                    placeholder="Пошук напрямку..."
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                />
                <p className="found mb-0" aria-live="polite">
                    Знайдено напрямків: <strong>{found.length}</strong>
                </p>
            </div>

            {found.length > 0 ? (
                <div className="row g-4">
                    {found.map((item) => (
                        <div className="col-12 col-md-6 col-lg-4" key={item.id}>
                            <Card {...item} onBuy={() => onBuy(item)} />
                        </div>
                    ))}
                </div>
            ) : (
                <p className="catalog-empty" role="status">
                    За вашим запитом нічого не знайдено. Спробуйте іншу назву.
                </p>
            )}
        </section>
    );
}
