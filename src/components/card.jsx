export default function Card({ title, text, price, image, imageAlt, onBuy }) {
    return (
        <article className="card h-100">
            <img
                src={image}
                className="card-img-top img-fluid"
                alt={imageAlt || title}
                width="400"
                height="250"
                loading="lazy"
            />
            <div className="card-body d-flex flex-column">
                <h3 className="card-title h4">{title}</h3>
                <p className="card-text text-secondary">{text}</p>
                <p className="fw-semibold text-primary mt-auto mb-3">
                    Вартість: {price} грн / год
                </p>
                <button
                    className="btn btn-primary rounded-pill px-4"
                    type="button"
                    onClick={onBuy}
                >
                    Обрати ментора
                </button>
            </div>
        </article>
    );
}
