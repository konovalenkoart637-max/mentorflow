export default function Mentoring() {
    return (
        <>
            <section id="mentors" className="py-4">
                <div className="mentor-panel border rounded-4 p-4 p-lg-5">
                    <h2 className="mb-4">Ментори</h2>
                    <div className="row gx-4 gy-3">
                        <div className="col-12 col-md-4">
                            <h3 className="h5">Frontend-ментор</h3>
                            <p className="mb-0">Розбере макет, підкаже, як організувати компоненти та дасть зворотний зв’язок щодо коду.</p>
                        </div>
                        <div className="col-12 col-md-4">
                            <h3 className="h5">Backend-ментор</h3>
                            <p className="mb-0">Допоможе спроєктувати API, побудувати запити до бази даних і підготуватися до співбесіди.</p>
                        </div>
                        <div className="col-12 col-md-4">
                            <h3 className="h5">QA-ментор</h3>
                            <p className="mb-0">Покаже, як скласти тест-кейси, описати дефекти та розпочати автоматизацію.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section id="reviews" className="py-4">
                <h2 className="mb-2">Відгуки</h2>
                <p className="text-secondary mb-4">Приклади відгуків для демонстрації розділу.</p>
                <div className="row g-4">
                    <div className="col-12 col-md-6 col-lg-4">
                        <figure className="review-card h-100 m-0 border rounded-4 p-4 bg-white">
                            <blockquote className="mb-3"><p className="mb-0">«Після розбору макета я самостійно зверстав адаптивну сторінку для портфоліо».</p></blockquote>
                            <figcaption className="small fw-semibold">Frontend</figcaption>
                        </figure>
                    </div>
                    <div className="col-12 col-md-6 col-lg-4">
                        <figure className="review-card h-100 m-0 border rounded-4 p-4 bg-white">
                            <blockquote className="mb-3"><p className="mb-0">«На консультації я зрозумів, як спроєктувати API і перевірити його запитами».</p></blockquote>
                            <figcaption className="small fw-semibold">Backend</figcaption>
                        </figure>
                    </div>
                    <div className="col-12 col-md-6 col-lg-4">
                        <figure className="review-card h-100 m-0 border rounded-4 p-4 bg-white">
                            <blockquote className="mb-3"><p className="mb-0">«Тепер я можу написати тест-кейс і правильно описати знайдений дефект».</p></blockquote>
                            <figcaption className="small fw-semibold">QA</figcaption>
                        </figure>
                    </div>
                </div>
            </section>
        </>
    );
}
