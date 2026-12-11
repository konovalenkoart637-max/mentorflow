import { useState } from "react";
import Header from "./components/Header.jsx";
import Catalog from "./components/Catalog.jsx";
import Mentoring from "./components/Mentoring.jsx";
import { products } from "./data/products.js";

export default function App() {
    const [count, setCount] = useState(0);

    const [direction, setDirection] = useState(String(products[0].id));
    const [orderResult, setOrderResult] = useState("");
    const [shareResult, setShareResult] = useState("");

    function addToCart(product) {
        setCount((currentCount) => currentCount + 1);
        setDirection(String(product.id));
        setOrderResult("");
    }

    function checkOrder(event) {
        event.preventDefault();
        const phone = event.currentTarget.elements.phone;
        const digits = phone.value.trim().replace(/[\s().-]/g, "");

        if (!/^\+?[0-9]{7,15}$/.test(digits)) {
            phone.setCustomValidity("Введіть номер із 7–15 цифр.");
            phone.reportValidity();
            return;
        }

        const product = products.find((item) => String(item.id) === direction);
        setOrderResult('Заявка на напрям «' + product.title + '» пройшла перевірку.');
    }

    async function shareSite() {
        const url = new URL(".", window.location.href).href;
        try {
            if (navigator.share) {
                await navigator.share({ title: document.title, url });
            } else {
                await navigator.clipboard.writeText(url);
                setShareResult("Посилання скопійовано.");
            }
        } catch (error) {
            if (error.name !== "AbortError") setShareResult("Скопіюйте адресу з рядка браузера.");
        }
    }

    return (
        <>
            <div id="top"></div>
            <a className="visually-hidden-focusable skip-link" href="#main">До основного вмісту</a>
            <Header count={count} />

            <main className="container" id="main" tabIndex={-1}>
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

                <Mentoring />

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
                            <form method="post" onSubmit={checkOrder} onInput={() => setOrderResult("")}>
                                <p className="form-note">Навчальна форма для перевірки тестової заявки.</p>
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
                                        autoComplete="tel"
                                        onChange={(event) => event.target.setCustomValidity("")}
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
                                        value={direction}
                                        onChange={(event) => setDirection(event.target.value)}
                                    >
                                        {products.map((item) => (
                                            <option value={item.id} key={item.id}>{item.title}</option>
                                        ))}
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
                                    Перевірити заявку
                                </button>
                                <p className="mt-2 mb-0 fw-semibold" id="order-result" role="status">{orderResult}</p>
                            </form>
                        </div>
                    </div>
                </section>
            </main>

            <footer id="contacts" className="site-footer bg-dark text-white py-4 mt-4">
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
                            <h2 className="h6 fw-semibold mb-2">Контакти</h2>
                            <a className="d-block text-white" href="#order">
                                Форма замовлення ментора
                            </a>
                            <button className="btn btn-sm btn-outline-light mt-2" type="button" onClick={shareSite}>
                                Поділитися сайтом
                            </button>
                            <p className="small mt-2 mb-0" role="status">{shareResult}</p>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
}
