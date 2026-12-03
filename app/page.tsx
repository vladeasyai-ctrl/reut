function Wish({
  id,
  src,
  caption,
  detail,
}: {
  id: string;
  src: string;
  caption: string;
  detail: string;
}) {
  return (
    <td className="item">
      <figure className="shot">
        <div className="frame" tabIndex={0} aria-describedby={id}>
          <img src={src} alt={caption} />
          <p className="hover" id={id}>
            {detail}
          </p>
        </div>
        <figcaption>{caption}</figcaption>
      </figure>
    </td>
  );
}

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
                  <Wish
                    id="pepsi"
                    src="/pepsi-raspberry-case.svg"
                    caption="Ящик Pepsi с малиной"
                    detail="Ящик малиновой Pepsi в жестяных банках."
                  />
                  <Wish
                    id="knife"
                    src="/kitchen-knife.svg"
                    caption="Хороший большой нож"
                    detail="Ему нравится готовить, и он хочет хороший большой нож."
                  />
                  <Wish
                    id="board"
                    src="/wooden-board.svg"
                    caption="Деревянная доска"
                    detail="Средняя деревянная доска, не огромная. Ему нравится готовить."
                  />
                  <Wish
                    id="syrups"
                    src="/coffee-syrups.svg"
                    caption="Набор сиропов для кофе"
                    detail="Очень понравился айс-кофе с бананом и карамелью в одном Starbucks в Берлине. Если кто-то захочет, было бы здорово узнать, как его делают, и купить подходящие ингредиенты. Казалось, это что-то своё, вроде сиропа white banana. Я один раз пытался разобраться."
                  />
                  <td className="rest" />
                </tr>
                <tr>
                  <th className="rank rank-a" scope="row">
                    A
                  </th>
                  <Wish
                    id="gazator"
                    src="/bottle-carbonator.svg"
                    caption="Газатор"
                    detail="Устройство ставят на бутылку, добавляют сироп, например сироп Pepsi, и газируют напиток."
                  />
                  <td className="rest" colSpan={4} />
                </tr>
                <tr>
                  <th className="rank rank-b" scope="row">
                    B
                  </th>
                  <td className="rest" colSpan={5}>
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
