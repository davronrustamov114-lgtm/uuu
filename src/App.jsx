
import { useState } from "react";
import "./App.css";

const initialServices = [
  { id: 1, name: "Classic Haircut", price: 80000 },
  { id: 2, name: "Beard Styling", price: 50000 },
  { id: 3, name: "Premium Haircut", price: 100000 },
  { id: 4, name: "Hair & Beard", price: 120000 },
];

const translations = {
  uz: {
    home: "Bosh sahifa",
    services: "Xizmatlar",
    booking: "Joy band qilish",
    saved: "Saqlanganlar",
    admin: "Admin panel",
    title: "GOLDEN BARBER",
    subtitle: "Sizning uslubingiz — bizning mahoratimiz",
    book: "Joy band qilish",
    popular: "Mashhur xizmatlar",
    save: "Saqlash",
    name: "Ismingiz",
    phone: "Telefon raqamingiz",
    date: "Sana",
    choose: "Xizmatni tanlang",
    send: "Buyurtma berish",
    password: "Admin paroli",
    login: "Kirish",
    wrong: "Parol noto‘g‘ri",
    total: "Jami buyurtmalar",
    revenue: "Taxminiy daromad",
    top: "Eng ko‘p tanlangan xizmatlar",
    weekly: "Haftalik buyurtmalar",
    share: "Xizmatlar ulushi",
    recent: "Oxirgi buyurtmalar",
    empty: "Hozircha buyurtmalar yo‘q",
    logout: "Chiqish",
  },
  ru: {
    home: "Главная",
    services: "Услуги",
    booking: "Запись",
    saved: "Избранное",
    admin: "Админ",
    title: "GOLDEN BARBER",
    subtitle: "Ваш стиль — наше мастерство",
    book: "Записаться",
    popular: "Популярные услуги",
    save: "Сохранить",
    name: "Ваше имя",
    phone: "Номер телефона",
    date: "Дата",
    choose: "Выберите услугу",
    send: "Отправить заказ",
    password: "Пароль администратора",
    login: "Войти",
    wrong: "Неверный пароль",
    total: "Всего заказов",
    revenue: "Примерный доход",
    top: "Популярные услуги",
    weekly: "Заказы за неделю",
    share: "Доля услуг",
    recent: "Последние заказы",
    empty: "Заказов пока нет",
    logout: "Выйти",
  },
  en: {
    home: "Home",
    services: "Services",
    booking: "Booking",
    saved: "Saved",
    admin: "Admin",
    title: "GOLDEN BARBER",
    subtitle: "Your style — our craftsmanship",
    book: "Book now",
    popular: "Popular services",
    save: "Save",
    name: "Your name",
    phone: "Phone number",
    date: "Date",
    choose: "Choose a service",
    send: "Send booking",
    password: "Admin password",
    login: "Login",
    wrong: "Incorrect password",
    total: "Total bookings",
    revenue: "Estimated revenue",
    top: "Most selected services",
    weekly: "Weekly bookings",
    share: "Service share",
    recent: "Recent bookings",
    empty: "No bookings yet",
    logout: "Logout",
  },
};

function AdminPanel({ appointments, services, t, onLogout }) {
  const total = appointments.length;

  const stats = services.map((service) => {
    const count = appointments.filter(
      (booking) => booking.serviceId === service.id
    ).length;

    return { ...service, count };
  }).sort((a, b) => b.count - a.count);

  const revenue = appointments.reduce((sum, booking) => {
    const service = services.find((item) => item.id === booking.serviceId);
    return sum + (service?.price || 0);
  }, 0);

  const maxCount = Math.max(1, ...stats.map((item) => item.count));
  const colors = ["#e0b96e", "#bd9147", "#89652e", "#60451f"];
  const circumference = 2 * Math.PI * 52;

  const weekly = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));

    const count = appointments.filter((booking) => {
      if (!booking.createdAt) return false;
      return new Date(booking.createdAt).toDateString() === date.toDateString();
    }).length;

    return {
      label: ["Du", "Se", "Cho", "Pa", "Ju", "Sha", "Ya"][(date.getDay() + 6) % 7],
      count,
    };
  });

  const maxWeekly = Math.max(1, ...weekly.map((item) => item.count));
  let currentOffset = 0;

  return (
    <div className="admin-dashboard">
      <div className="admin-heading">
        <div>
          <span className="admin-label">GOLDEN BARBER</span>
          <h1>Dashboard</h1>
          <p>Salon faoliyati statistikasi</p>
        </div>
        <button className="admin-logout" onClick={onLogout}>
          {t.logout}
        </button>
      </div>

      <div className="admin-stats">
        <div className="admin-stat">
          <span>{t.total}</span>
          <strong>{total}</strong>
        </div>
        <div className="admin-stat">
          <span>{t.revenue}</span>
          <strong>{revenue.toLocaleString("uz-UZ")} so‘m</strong>
        </div>
        <div className="admin-stat">
          <span>Eng mashhur xizmat</span>
          <strong className="small-stat">
            {stats[0]?.count > 0 ? stats[0].name : "Hozircha yo‘q"}
          </strong>
        </div>
      </div>

      <div className="admin-charts">
        <section className="admin-card">
          <h2>{t.weekly}</h2>
          <div className="bar-chart">
            {weekly.map((item, index) => (
              <div className="bar-item" key={index}>
                <strong>{item.count}</strong>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{
                      height: `${(item.count / maxWeekly) * 100}%`,
                    }}
                  />
                </div>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="admin-card">
          <h2>{t.share}</h2>
          <div className="donut-area">
            <svg viewBox="0 0 140 140" className="donut-chart">
              <circle
                cx="70"
                cy="70"
                r="52"
                fill="none"
                stroke="#292929"
                strokeWidth="16"
              />

              {stats.map((item, index) => {
                const percent = total ? (item.count / total) * 100 : 0;
                const dash = (percent / 100) * circumference;
                const offset = currentOffset;
                currentOffset += dash;

                return (
                  <circle
                    key={item.id}
                    cx="70"
                    cy="70"
                    r="52"
                    fill="none"
                    stroke={colors[index % colors.length]}
                    strokeWidth="16"
                    strokeDasharray={`${dash} ${circumference - dash}`}
                    strokeDashoffset={-offset}
                    transform="rotate(-90 70 70)"
                  />
                );
              })}

              <text
                x="70"
                y="67"
                textAnchor="middle"
                fill="#fff"
                fontSize="22"
                fontWeight="bold"
              >
                {total}
              </text>
              <text
                x="70"
                y="84"
                textAnchor="middle"
                fill="#aaa"
                fontSize="9"
              >
                BUYURTMA
              </text>
            </svg>

            <div className="donut-legend">
              {stats.map((item, index) => (
                <div className="legend-row" key={item.id}>
                  <i style={{ background: colors[index % colors.length] }} />
                  <span>{item.name}</span>
                  <b>{total ? Math.round((item.count / total) * 100) : 0}%</b>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <section className="admin-card ranking-card">
        <h2>{t.top}</h2>
        {stats.map((item, index) => (
          <div className="ranking-row" key={item.id}>
            <div className="rank-number">{index + 1}</div>
            <div className="rank-info">
              <div className="rank-title">
                <strong>{item.name}</strong>
                <span>{item.count} ta</span>
              </div>
              <div className="rank-track">
                <div
                  className="rank-fill"
                  style={{ width: `${(item.count / maxCount) * 100}%` }}
                />
              </div>
            </div>
            <b>{total ? Math.round((item.count / total) * 100) : 0}%</b>
          </div>
        ))}
      </section>

      <section className="admin-card">
        <h2>{t.recent}</h2>
        {appointments.length === 0 ? (
          <p className="empty-admin">{t.empty}</p>
        ) : (
          [...appointments].reverse().slice(0, 10).map((booking) => (
            <div className="order-row" key={booking.id}>
              <div>
                <strong>{booking.name}</strong>
                <span>
                  {services.find((s) => s.id === booking.serviceId)?.name}
                </span>
              </div>
              <span>{booking.date}</span>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

export default function App() {
  const [language, setLanguage] = useState("uz");
  const [page, setPage] = useState("home");
  const [saved, setSaved] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [adminLogged, setAdminLogged] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    serviceId: "",
  });

  const t = translations[language];

  function bookAppointment(event) {
    event.preventDefault();

    const newBooking = {
      id: Date.now(),
      name: form.name,
      phone: form.phone,
      date: form.date,
      serviceId: Number(form.serviceId),
      createdAt: new Date().toISOString(),
    };

    setAppointments((old) => [...old, newBooking]);
    setForm({ name: "", phone: "", date: "", serviceId: "" });
    alert("Buyurtma qabul qilindi!");
    setPage("home");
  }

  function loginAdmin(event) {
    event.preventDefault();

    if (password === "0000") {
      setAdminLogged(true);
      setError("");
    } else {
      setError(t.wrong);
    }
  }

  return (
    <div className="app">
      <header className="navbar">
        <div className="brand">GOLDEN <span>BARBER</span></div>

        <nav>
          {["home", "services", "booking", "saved"].map((item) => (
            <button
              key={item}
              className={page === item ? "active" : ""}
              onClick={() => setPage(item)}
            >
              {t[item]}
            </button>
          ))}
        </nav>

        <select
          value={language}
          onChange={(event) => setLanguage(event.target.value)}
          aria-label="Language"
        >
          <option value="uz">UZ</option>
          <option value="ru">RU</option>
          <option value="en">EN</option>
        </select>
      </header>

      <main>
        {page === "home" && (
          <section className="hero">
            <div className="hero-content">
              <span className="admin-label">PREMIUM BARBERSHOP</span>
              <h1>{t.title}</h1>
              <p>{t.subtitle}</p>
              <button onClick={() => setPage("booking")}>{t.book}</button>
            </div>
            <div className="hero-photo">
              <img
                src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=1200"
                alt="Professional barbershop"
              />
            </div>
          </section>
        )}

        {page === "services" && (
          <section className="page-section">
            <h1>{t.popular}</h1>
            <div className="service-grid">
              {initialServices.map((service) => (
                <article className="service-card" key={service.id}>
                  <h2>{service.name}</h2>
                  <p>{service.price.toLocaleString("uz-UZ")} so‘m</p>
                  <button
                    className="save-button"
                    onClick={() =>
                      setSaved((old) =>
                        old.includes(service.id)
                          ? old.filter((id) => id !== service.id)
                          : [...old, service.id]
                      )
                    }
                  >
                    {saved.includes(service.id) ? "✂ Saqlandi" : "✂ " + t.save}
                  </button>
                  <button onClick={() => {
                    setForm((old) => ({ ...old, serviceId: String(service.id) }));
                    setPage("booking");
                  }}>
                    {t.book}
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}

        {page === "booking" && (
          <section className="page-section">
            <h1>{t.booking}</h1>
            <form className="booking-form" onSubmit={bookAppointment}>
              <input
                required
                placeholder={t.name}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <input
                required
                type="tel"
                placeholder={t.phone}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
              <input
                required
                type="date"
                min={new Date().toISOString().split("T")[0]}
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
              <select
                required
                value={form.serviceId}
                onChange={(e) => setForm({ ...form, serviceId: e.target.value })}
              >
                <option value="">{t.choose}</option>
                {initialServices.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.name}
                  </option>
                ))}
              </select>
              <button type="submit">{t.send}</button>
            </form>
          </section>
        )}

        {page === "saved" && (
          <section className="page-section">
            <h1>{t.saved}</h1>
            <div className="service-grid">
              {initialServices.filter((s) => saved.includes(s.id)).map((service) => (
                <article className="service-card" key={service.id}>
                  <h2>{service.name}</h2>
                  <p>{service.price.toLocaleString("uz-UZ")} so‘m</p>
                  <button
                    onClick={() => setSaved((old) => old.filter((id) => id !== service.id))}
                  >
                    ✂ O‘chirish
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}

        {page === "admin" && (
          <section className="page-section">
            {!adminLogged ? (
              <form className="booking-form" onSubmit={loginAdmin}>
                <h1>{t.admin}</h1>
                <input
                  type="password"
                  placeholder={t.password}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                {error && <p className="error-message">{error}</p>}
                <button type="submit">{t.login}</button>
              </form>
            ) : (
              <AdminPanel
                appointments={appointments}
                services={initialServices}
                t={t}
                onLogout={() => {
                  setAdminLogged(false);
                  setPage("home");
                }}
              />
            )}
          </section>
        )}
      </main>

      <footer className="site-footer">
        <button onClick={() => setPage("admin")}>{t.admin}</button>
        <p>GOLDEN BARBER © 2026</p>
      </footer>
    </div>
  );
}
