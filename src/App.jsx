
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import {
  ArrowDown,
  ArrowUpRight,
  Waves,
  Palmtree,
  Sparkles,
  CalendarDays,
  Users,
  Baby,
  BedDouble,
  CheckCircle,
} from "lucide-react";

import "./App.css";

// FORMAT DES DATES

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function nextDay(value) {
  const date = new Date(`${value}T12:00:00`);
  date.setDate(date.getDate() + 1);
  return formatDate(date);
}

// BARRE DE RÉSERVATION

function BookingBar() {
  const reducedMotion = useReducedMotion();
  const today = formatDate(new Date());

  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [adults, setAdults] = useState("2");
  const [children, setChildren] = useState("0");
  const [room, setRoom] = useState("Chambre Deluxe");

  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  function resetResult() {
    setError("");
    setResult(null);
  }

  function handleBooking(event) {
    event.preventDefault();
    resetResult();

    if (!arrival || !departure) {
      setError("Veuillez sélectionner vos dates de séjour.");
      return;
    }

    if (arrival < today) {
      setError("La date d'arrivée ne peut pas être passée.");
      return;
    }

    if (departure <= arrival) {
      setError("La date de départ doit être après l'arrivée.");
      return;
    }

    const nights =
      (Date.parse(departure) - Date.parse(arrival)) /
      86400000;

    setResult({
      nights,
      guests: Number(adults) + Number(children),
      room,
    });
  }

  return (
    <section className="booking-section" id="reservation">

      <motion.div
        className="booking-container"
        initial={reducedMotion ? false : { opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reducedMotion ? 0 : 0.8 }}
      >

        <div className="booking-heading">
          <span>VOTRE VOYAGE COMMENCE ICI</span>

          <h2>Réservez votre évasion.</h2>

          <p>
            Quelques instants suffisent pour imaginer
            votre prochain séjour au paradis.
          </p>
        </div>

        <form
          className="booking-form"
          onSubmit={handleBooking}
          noValidate
        >

          <label className="booking-field">
            <span>
              <CalendarDays size={17} />
              ARRIVÉE
            </span>

            <input
              type="date"
              min={today}
              value={arrival}
              required
              onChange={(e) => {
                const value = e.target.value;
                setArrival(value);

                if (departure && departure <= value) {
                  setDeparture("");
                }

                resetResult();
              }}
            />
          </label>

          <label className="booking-field">
            <span>
              <CalendarDays size={17} />
              DÉPART
            </span>

            <input
              type="date"
              min={nextDay(arrival || today)}
              value={departure}
              required
              onChange={(e) => {
                setDeparture(e.target.value);
                resetResult();
              }}
            />
          </label>

          <label className="booking-field">
            <span>
              <Users size={17} />
              ADULTES
            </span>

            <select
              value={adults}
              onChange={(e) => {
                setAdults(e.target.value);
                resetResult();
              }}
            >
              <option value="1">1 adulte</option>
              <option value="2">2 adultes</option>
              <option value="3">3 adultes</option>
              <option value="4">4 adultes</option>
            </select>
          </label>

          <label className="booking-field">
            <span>
              <Baby size={17} />
              ENFANTS
            </span>

            <select
              value={children}
              onChange={(e) => {
                setChildren(e.target.value);
                resetResult();
              }}
            >
              <option value="0">0 enfant</option>
              <option value="1">1 enfant</option>
              <option value="2">2 enfants</option>
              <option value="3">3 enfants</option>
            </select>
          </label>

          <label className="booking-field">
            <span>
              <BedDouble size={17} />
              HÉBERGEMENT
            </span>

            <select
              value={room}
              onChange={(e) => {
                setRoom(e.target.value);
                resetResult();
              }}
            >
              <option>Chambre Deluxe</option>
              <option>Suite Prestige</option>
              <option>Villa privée</option>
            </select>
          </label>

          <button type="submit" className="booking-button">
            Vérifier
            <ArrowUpRight size={20} />
          </button>

        </form>

        {error && (
          <p className="booking-error" role="alert">
            {error}
          </p>
        )}

        {result && (
          <motion.div
            className="booking-result"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            role="status"
          >
            <CheckCircle size={30} />

            <div>
              <h3>Votre séjour personnalisé</h3>

              <p>
                {result.nights} nuit(s) ·
                {" "}{result.guests} voyageur(s) ·
                {" "}{result.room}
              </p>

              <small>
                Simulation — disponibilité non vérifiée.
              </small>
            </div>
          </motion.div>
        )}

      </motion.div>

    </section>
  );
}

// APPLICATION PRINCIPALE

function App() {
  const reducedMotion = useReducedMotion();

  return (
    <>

      <section className="hero" id="accueil">

        <header className="navbar">

          <a href="#accueil" className="logo">
            <span className="logo-stars">★★★★★</span>

            <h2>HÔTEL STARS</h2>

            <span className="logo-subtitle">
              TROPICAL RESORT & SPA
            </span>
          </a>

          <nav className="nav-links">
            <a href="#accueil">Accueil</a>
            <a href="#decouvrir">Découvrir</a>
            <a href="#reservation">Réservation</a>
          </nav>

          <a href="#reservation" className="nav-button">
            Réserver <ArrowUpRight size={17} />
          </a>

        </header>

        <motion.div
          className="hero-content"
          initial={reducedMotion ? false : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 1.5 }}
        >

          <span className="hero-label">
            UNE DESTINATION D'EXCEPTION
          </span>

          <h1>
            Votre évasion
            <br />
            <em>sous les étoiles.</em>
          </h1>

          <p>
            Découvrez un paradis tropical où le luxe,
            la nature et la sérénité se rencontrent
            pour créer des souvenirs inoubliables.
          </p>

          <a href="#decouvrir" className="primary-button">
            Découvrir le resort
            <ArrowUpRight size={20} />
          </a>

        </motion.div>

        <a href="#reservation" className="scroll-indicator">
          <span>EXPLORER</span>
          <ArrowDown size={22} />
        </a>

        <div className="hero-location">
          <Palmtree size={18} />
          PRIVATE ISLAND · LUXURY RESORT
        </div>

      </section>

      {/* BARRE DE RÉSERVATION */}

      <BookingBar />

      {/* SECTION DÉCOUVRIR */}

      <section className="discover" id="decouvrir">

        <span className="section-label">
          BIENVENUE AU PARADIS
        </span>

        <h2>Bien plus qu'un séjour.</h2>

        <p>
          Une île privée, des expériences uniques
          et des instants suspendus dans le temps.
        </p>

        <div className="experience-grid">

          <article className="experience-card">
            <Palmtree size={36} />
            <h3>Villas privées</h3>
            <p>Un refuge luxueux au cœur de la nature.</p>
          </article>

          <article className="experience-card">
            <Waves size={36} />
            <h3>Piscines & Lagon</h3>
            <p>Plongez dans un univers de sérénité.</p>
          </article>

          <article className="experience-card">
            <Sparkles size={36} />
            <h3>Spa & Bien-être</h3>
            <p>Redécouvrez l'équilibre du corps et de l'esprit.</p>
          </article>

        </div>

      </section>

    </>
  );
}

export default App;
