export default function Header({ count }) {
    return (
        <header className="site-header">
            <nav
                className="navbar navbar-expand-md bg-white border-bottom"
                aria-label="Головна навігація"
            >
                <div className="container">
                    <a className="navbar-brand" href="#top">MentorFlow</a>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#menu"
                        aria-controls="menu"
                        aria-expanded="false"
                        aria-label="Відкрити меню"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="menu">
                        <ul className="navbar-nav ms-auto align-items-md-center">
                            <li className="nav-item">
                                <a className="nav-link" href="#catalog">Каталог</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#delivery">Доставка</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#order">Замовлення</a>
                            </li>
                            <li className="nav-item ms-md-3 mt-2 mt-md-0">
                                <span className="cart-count" aria-live="polite">
                                    Обрано: <strong>{count}</strong>
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    );
}
