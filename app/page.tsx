export default function HomePage() {
  return (
    <div className="page">
      <main>
        <header className="intro">
          <h1>Uladzislau Reut</h1>
          <p>Это его страница.</p>
        </header>

        <section className="wishlist" aria-labelledby="wishlist-title">
          <h2 id="wishlist-title">Список желаний</h2>
          <p className="wishlist-note">Сначала самое желанное.</p>
          <div className="tiers-scroll">
            <table className="tiers">
              <tbody>
                <tr>
                  <th className="rank rank-s" scope="row">
                    S
                  </th>
                  <td className="item">
                    <img
                      src="/pepsi-raspberry-case.svg"
                      alt="Коробка жестяных банок Pepsi Raspberry и одна банка крупным планом"
                    />
                    <p>
                      Ящик Pepsi со вкусом малины, в жестяных банках. На фото
                      коробка Pepsi Raspberry: 24 банки по 330 мл, рядом одна
                      банка крупным планом. На банках написано Raspberry
                      Flavour.
                    </p>
                  </td>
                  <td className="item">
                    <p>
                      Хороший нож и деревянная разделочная доска. Доска
                      деревянная и небольшая, обычная разделочная, не огромная.
                      Ему нравится готовить.
                    </p>
                  </td>
                  <td className="rest" />
                </tr>
                <tr>
                  <th className="rank rank-a" scope="row">
                    A
                  </th>
                  <td className="item">
                    <p>
                      Сатуратор: устройство, которое ставят на бутылку. В неё
                      добавляют сироп, например сироп Pepsi, и газируют напиток.
                    </p>
                  </td>
                  <td className="rest" colSpan={2} />
                </tr>
                <tr>
                  <th className="rank rank-b" scope="row">
                    B
                  </th>
                  <td className="rest" colSpan={3}>
                    <p className="empty">Пока пусто. Сюда добавится позже.</p>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
