import { useState } from "react";
import Header from "./components/Header.jsx";
import Catalog from "./components/Catalog.jsx";

export default function App() {
    const [count, setCount] = useState(0);

    function addToCart() {
        setCount((currentCount) => currentCount + 1);
    }

    return (
        <>
            <div id="top"></div>
            <Header count={count} />

            <main className="container">
                <section id="hero" className="hero" aria-labelledby="hero-title">
                    <div className="py-5">
                        <p
                            className="hero-eyebrow text-primary text-uppercase
                                     small fw-semibold mb-3"
                        >
                            IT-менторство
                        </p>
                        <h1 id="hero-title" className="hero-title mb-4">
                            Знайди ментора для зростання в IT
                        </h1>
                        <p className="hero-text text-secondary mb-4">
                            MentorFlow допомагає студентам і початківцям отримати
                            практичний супровід, кар'єрні поради та
                            індивідуальне навчання.
                        </p>
                        <a
                            className="btn btn-primary btn-lg rounded-pill px-4"
                            href="#catalog"
                        >
                            Обрати ментора
                        </a>
                    </div>
                </section>

                <Catalog onBuy={addToCart} />

                <section
                    id="delivery"
                    className="py-3"
                    aria-labelledby="delivery-title"
                >
                    <h2 id="delivery-title" className="mb-3">
                        Умови доставки навчальних матеріалів
                    </h2>
                    <p>
                        Після консультації користувач може отримати додаткові
                        навчальні матеріали в електронному або друкованому форматі.
                    </p>

                    <div className="table-responsive">
                        <table className="table table-bordered caption-top align-top">
                            <caption>Способи та умови доставки матеріалів</caption>
                            <thead className="table-light">
                                <tr>
                                    <th scope="col">Спосіб доставки</th>
                                    <th scope="col">Термін</th>
                                    <th scope="col">Вартість</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Електронна пошта</td>
                                    <td>Після консультації</td>
                                    <td>Безкоштовно</td>
                                </tr>
                                <tr>
                                    <td>Нова пошта</td>
                                    <td>За умовами перевізника</td>
                                    <td>За тарифами перевізника</td>
                                </tr>
                                <tr>
                                    <td>Укрпошта</td>
                                    <td>За умовами перевізника</td>
                                    <td>За тарифами перевізника</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                <section id="order" className="py-3" aria-labelledby="order-title">
                    <h2 id="order-title" className="mb-3">Замовлення ментора</h2>
                    <div className="row">
                        <div className="col-12 col-xl-6">
                            <form onSubmit={(event) => event.preventDefault()}>
                                <div className="mb-3">
                                    <label htmlFor="name" className="form-label">
                                        Ваше ім'я
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="name"
                                        name="name"
                                        placeholder="Олександр"
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="phone" className="form-label">
                                        Телефон
                                    </label>
                                    <input
                                        type="tel"
                                        className="form-control"
                                        id="phone"
                                        name="phone"
                                        placeholder="+380XXXXXXXXX"
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="direction" className="form-label">
                                        Напрямок навчання
                                    </label>
                                    <select
                                        className="form-select"
                                        id="direction"
                                        name="direction"
                                    >
                                        <option value="frontend">
                                            Frontend-розробка
                                        </option>
                                        <option value="backend">
                                            Backend-розробка
                                        </option>
                                        <option value="qa">QA-тестування</option>
                                        <option value="python">Python-розробка</option>
                                        <option value="devops">DevOps</option>
                                        <option value="ui-ux">UI/UX-дизайн</option>
                                    </select>
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="delivery-method" className="form-label">
                                        Спосіб отримання матеріалів
                                    </label>
                                    <select
                                        className="form-select"
                                        id="delivery-method"
                                        name="delivery_method"
                                    >
                                        <option value="email">Електронна пошта</option>
                                        <option value="nova-poshta">Нова пошта</option>
                                        <option value="ukrposhta">Укрпошта</option>
                                    </select>
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="comment" className="form-label">
                                        Коментар
                                    </label>
                                    <textarea
                                        className="form-control"
                                        id="comment"
                                        name="comment"
                                        rows="4"
                                        placeholder={
                                            "Ваші побажання, поточний рівень знань " +
                                            "або дані для доставки"
                                        }
                                    ></textarea>
                                </div>

                                <button
                                    className="btn btn-primary btn-lg rounded-pill px-4"
                                    type="submit"
                                >
                                    Оформити замовлення
                                </button>
                                <p className="form-note mt-2 mb-0">
                                    Демонстраційна форма: надсилання даних на сервер
                                    не налаштовано.
                                </p>
                            </form>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="site-footer bg-dark text-white py-4 mt-4">
                <div className="container">
                    <div className="row g-4">
                        <div className="col-12 col-md-4">
                            <p className="fw-semibold mb-2">MentorFlow, 2026</p>
                            <p className="mb-0">Платформа пошуку IT-менторів</p>
                        </div>
                        <div className="col-12 col-md-4">
                            <p className="fw-semibold mb-2">Навігація</p>
                            <a className="d-block text-white" href="#catalog">
                                Каталог напрямків
                            </a>
                            <a className="d-block text-white" href="#delivery">
                                Отримання матеріалів
                            </a>
                        </div>
                        <div className="col-12 col-md-4">
                            <p className="fw-semibold mb-2">Зворотний зв'язок</p>
                            <a className="d-block text-white" href="#order">
                                Форма замовлення ментора
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
}
