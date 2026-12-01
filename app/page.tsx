import { signIn, signOut } from "@/app/actions";
import { HOME_PAGE, knownEmails, pagesFor } from "@/lib/access";
import { getSessionEmail } from "@/lib/session";

export default async function HomePage() {
  const email = await getSessionEmail();
  const open = pagesFor(email).includes(HOME_PAGE);

  return (
    <div className="page">
      <main>
        <article className="letter">
          {open ? <Personal /> : <Locked email={email} />}
        </article>
      </main>
      <IdentitySwitch current={email} />
    </div>
  );
}

function Personal() {
  return (
    <>
      <p className="kicker">Личное</p>
      <h1>Uladzislau Reut</h1>
      <p className="note">Эта страница только для него.</p>
    </>
  );
}

function Locked({ email }: { email: string | null }) {
  return (
    <>
      <p className="kicker kicker-locked">Закрыто</p>
      <h1>Страница закрыта</h1>
      <p className="note">
        {email
          ? `Вы вошли как ${email}. Для этого адреса страница закрыта. Её видит только Uladzislau Reut.`
          : "Эта страница только для Uladzislau Reut. Войдите как он, чтобы её открыть."}
      </p>
    </>
  );
}

function IdentitySwitch({ current }: { current: string | null }) {
  return (
    <footer className="switcher">
      <p className="switcher-label">Посмотреть как</p>
      <div className="switcher-row">
        {knownEmails().map((email) => (
          <form key={email} action={signIn}>
            <input type="hidden" name="email" value={email} />
            <button
              type="submit"
              aria-current={current === email ? "true" : undefined}
            >
              {email}
            </button>
          </form>
        ))}
        {current ? (
          <form action={signOut}>
            <button type="submit" className="quiet">
              Выйти
            </button>
          </form>
        ) : null}
      </div>
    </footer>
  );
}
