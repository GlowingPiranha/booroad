import React, { useState, useEffect } from "react";
import DefaultLayout from "../layouts/DefaultLayout";
import { getTrips } from "../services/apiServices";

const DetailTripsPage = () => {
  const [showTrips, setShowTrips] = useState(false);
  const [destinations, setDestinations] = useState([]);

  useEffect(() => {
    getTrips()
      .then(res => setDestinations(res))
      .catch(err => console.error("Errore nel caricamento dei viaggi", err));
  }, []);

  // estraggo i continenti automaticamente
  const continents = [...new Set(destinations.map((d) => d.continent))];


  return (
    <DefaultLayout>
      <div className="trips-page">
        {/* hero */}
        <section className="trips-hero">
          <div className="hero-overlay"></div>
          <div className="hero-content">
            <h1>Un Viaggio Straordinario Intorno al Mondo</h1>
            <p>
              Parti per un’avventura unica e scopri le città più affascinanti
              d’Europa, America, Africa e Asia. Con BooRoad ogni viaggio diventa
              un’esperienza indimenticabile, ricca di emozioni e scoperte.
            </p>
            <button
              className="btn btn-outline-light mt-4 toggle-trips-btn"
              onClick={() => setShowTrips(!showTrips)}
            >
              {showTrips ? "Nascondi viaggi" : "Mostra viaggi disponibili"}
            </button>
          </div>
        </section>

        {/* continenti + destinazioni */}
        {showTrips && (
          <div className="container">
            <div className="row">
              <div className="col-12">
                <h2 className="trips-title text-center">Viaggi disponibili</h2>
              </div>

              {continents.map((continent) => (
                <div className="col-12" key={continent}>
                  <h2 className="continent-title">{continent}</h2>
                  <div className="trips-row-horizontal">
                    {destinations
                      .filter((d) => d.continent === continent)
                      .map((destination) => (
                        <div className="trip-card" key={destination.id}>
                          <img src={destination.image} alt={destination.city} />
                          <div className="trip-overlay">
                            <span className="destination">
                              {destination.city}
                            </span>
                            <span className="duration">
                              {destination.start} - {destination.end}
                            </span>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </DefaultLayout>
  );
};

export default DetailTripsPage;
