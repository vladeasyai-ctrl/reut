export default function HomePage() {
  return (
    <div className="page">
      <main>
        <article className="letter">
          <h1>Uladzislau Reut</h1>
          <p className="note">Список желаний. Сначала самое желанное.</p>

          <section className="tier">
            <h2>S</h2>
            <ol>
              <li>
                <p>Ящик Pepsi со вкусом малины, в жестяных банках.</p>
                <figure>
                  <img
                    src="/pepsi-raspberry-case.svg"
                    alt="Коробка жестяных банок Pepsi Raspberry и одна банка крупным планом"
                  />
                  <figcaption>
                    Коробка Pepsi Raspberry: 24 жестяные банки по 330 мл. На
                    банках написано Raspberry Flavour, рядом одна банка крупным
                    планом.
                  </figcaption>
                </figure>
              </li>
              <li>
                <p>
                  Хороший нож и деревянная разделочная доска. Доска деревянная
                  и небольшая, обычная разделочная, не огромная. Ему нравится
                  готовить.
                </p>
              </li>
            </ol>
          </section>

          <section className="tier">
            <h2>A</h2>
            <ol>
              <li>
                <p>
                  Сатуратор: устройство, которое ставят на бутылку. В неё
                  добавляют сироп, например сироп Pepsi, и газируют напиток.
                </p>
              </li>
            </ol>
          </section>

          <section className="tier">
            <h2>B</h2>
            <p className="empty">Пока пусто. Сюда добавится позже.</p>
          </section>
        </article>
      </main>
    </div>
  );
}
