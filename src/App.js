import React, { useState } from "react";

export default function App() {
  // 🌍 LANGUAGE
  const [lang, setLang] = useState("en");

  // 🚗 FORM
  const [departure, setDeparture] = useState("");
  const [destination, setDestination] = useState("");
  const [routeType, setRouteType] = useState("balanced");
  const [vehicleType, setVehicleType] = useState("diesel");

  // 📊 RESULT
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // 🌍 RTL SUPPORT
  const isArabic = lang === "ar";

  // 🌍 TRANSLATIONS
  const translations = {
    en: {
      title: "Smart Travel Planner",
      subtitle: "Estimate your Europe → Morocco road trip costs",
      departure: "Departure city",
      destination: "Destination city",
      route: "Route preference",
      vehicle: "Vehicle type",
      balanced: "Balanced",
      fastest: "Fastest",
      cheapest: "Cheapest",
      diesel: "Diesel",
      gasoline: "Gasoline",
      hybrid: "Hybrid",
      calculate: "Calculate trip",
      summary: "Trip Summary",
      distance: "Distance",
      duration: "Travel time",
      fuel: "Fuel cost",
      tolls: "Tolls",
      ferry: "Ferry",
      total: "Total estimated cost",
      hotels: "Hotels Along Your Route",
      mechanics: "Mechanics Along Your Route",
      ferryRoute: "Recommended ferry crossing",
    },

    fr: {
      title: "Planificateur de Voyage",
      subtitle: "Estimez le coût de votre trajet Europe → Maroc",
      departure: "Ville de départ",
      destination: "Ville de destination",
      route: "Préférence d'itinéraire",
      vehicle: "Type de véhicule",
      balanced: "Équilibré",
      fastest: "Le plus rapide",
      cheapest: "Le moins cher",
      diesel: "Diesel",
      gasoline: "Essence",
      hybrid: "Hybride",
      calculate: "Calculer le trajet",
      summary: "Résumé du voyage",
      distance: "Distance",
      duration: "Temps de trajet",
      fuel: "Carburant",
      tolls: "Péages",
      ferry: "Ferry",
      total: "Coût total estimé",
      hotels: "Hôtels sur votre route",
      mechanics: "Garages sur votre route",
      ferryRoute: "Traversée ferry recommandée",
    },

    ar: {
      title: "مخطط السفر الذكي",
      subtitle: "احسب تكلفة رحلتك من أوروبا إلى المغرب",
      departure: "مدينة الانطلاق",
      destination: "مدينة الوصول",
      route: "نوع الطريق",
      vehicle: "نوع السيارة",
      balanced: "متوازن",
      fastest: "الأسرع",
      cheapest: "الأرخص",
      diesel: "ديزل",
      gasoline: "بنزين",
      hybrid: "هايبرد",
      calculate: "احسب الرحلة",
      summary: "ملخص الرحلة",
      distance: "المسافة",
      duration: "مدة الرحلة",
      fuel: "تكلفة الوقود",
      tolls: "الرسوم",
      ferry: "العبّارة",
      total: "التكلفة الإجمالية",
      hotels: "فنادق على الطريق",
      mechanics: "ميكانيكيون على الطريق",
      ferryRoute: "خط العبّارة المقترح",
    },
  };

  const t = translations[lang];

  // 🌍 CITIES
  const cities = [
    "Paris",
    "Lyon",
    "Marseille",
    "Brussels",
    "Amsterdam",
    "Madrid",
    "Barcelona",
    "Seville",
    "Tangier",
    "Rabat",
    "Casablanca",
    "Marrakech",
  ];

  // 🏨 HOTELS
  const hotelsData = [
    {
      name: "Lyon Central Hotel",
      city: "Lyon",
      country: "France",
      km: 450,
      price: 95,
    },
    {
      name: "Barcelona Road Hotel",
      city: "Barcelona",
      country: "Spain",
      km: 1000,
      price: 85,
    },
    {
      name: "Madrid Rest Hotel",
      city: "Madrid",
      country: "Spain",
      km: 1200,
      price: 75,
    },
    {
      name: "Algeciras Ferry Hotel",
      city: "Algeciras",
      country: "Spain",
      km: 1650,
      price: 70,
    },
  ];

  // 🛠️ MECHANICS
  const mechanicsData = [
    {
      name: "Lyon Garage Express",
      city: "Lyon",
      country: "France",
      km: 450,
      service: "Oil change & tires",
    },
    {
      name: "Barcelona Auto Repair",
      city: "Barcelona",
      country: "Spain",
      km: 1000,
      service: "Brake & tire repair",
    },
    {
      name: "Madrid Road Assistance",
      city: "Madrid",
      country: "Spain",
      km: 1200,
      service: "24/7 roadside assistance",
    },
    {
      name: "Tangier Auto Check",
      city: "Tangier",
      country: "Morocco",
      km: 1900,
      service: "Vehicle inspection",
    },
  ];

  // 🚗 CALCULATE
  const calculateTrip = async () => {
    if (!departure || !destination) return;

    setLoading(true);

    try {
      // 🌍 GET COORDINATES
      const getCoords = async (city) => {
        const url =
          "https://nominatim.openstreetmap.org/search?format=json&q=" +
          encodeURIComponent(city);

        const res = await fetch(url);

        const data = await res.json();

        if (!data || !data[0]) return null;

        return {
          lat: data[0].lat,
          lon: data[0].lon,
        };
      };

      const start = await getCoords(departure);
      const end = await getCoords(destination);

      if (!start || !end) {
        alert("City not found");
        setLoading(false);
        return;
      }

      // 🚗 ROUTE API
      const routeUrl =
        "https://router.project-osrm.org/route/v1/driving/" +
        start.lon +
        "," +
        start.lat +
        ";" +
        end.lon +
        "," +
        end.lat +
        "?overview=false";

      const routeRes = await fetch(routeUrl);

      const routeData = await routeRes.json();

      if (!routeData.routes || !routeData.routes[0]) {
        alert("Route not found");
        setLoading(false);
        return;
      }

      let distance = routeData.routes[0].distance / 1000;

      const duration = routeData.routes[0].duration / 3600;

      // 🛣️ ROUTE PREFERENCES
      if (routeType === "fastest") {
        distance *= 1.05;
      }

      if (routeType === "cheapest") {
        distance *= 0.95;
      }

      // ⛽ VEHICLE SETTINGS
      let fuelConsumption = 6;
      let fuelPrice = 1.68;

      if (vehicleType === "gasoline") {
        fuelConsumption = 7.8;
        fuelPrice = 1.85;
      }

      if (vehicleType === "hybrid") {
        fuelConsumption = 4.8;
        fuelPrice = 1.8;
      }

      // ⛽ REALISTIC FUEL
      const fuel = (distance / 100) * fuelConsumption * fuelPrice;

      // 🛣️ TOLLS
      let tolls = 0;

      if (distance > 300) {
        tolls = distance * 0.045;
      }

      // 🚢 FERRY
      const moroccoCities = ["Tangier", "Rabat", "Casablanca", "Marrakech"];

      const moroccoTrip = moroccoCities.includes(destination);

      let ferry = 0;
      let ferryRoute = null;

      if (moroccoTrip) {
        ferry = 180;
        ferryRoute = "Algeciras → Tangier Med";
      }

      // 🏨 FILTER HOTELS
      const hotels = hotelsData.filter((hotel) => hotel.km <= distance + 200);

      // 🛠️ FILTER MECHANICS
      const mechanics = mechanicsData.filter(
        (mech) => mech.km <= distance + 200
      );

      setResult({
        distance: Math.round(distance),
        duration: Math.round(duration),
        fuel: Math.round(fuel),
        tolls: Math.round(tolls),
        ferry,
        ferryRoute,
        total: Math.round(fuel + tolls + ferry),
        hotels,
        mechanics,
      });
    } catch (err) {
      console.log(err);
      alert("Calculation failed");
    }

    setLoading(false);
  };

  // 🗺️ MAP
  const mapUrl =
    "https://www.google.com/maps?q=" +
    encodeURIComponent(
      (departure || "Paris") + " to " + (destination || "Tangier")
    ) +
    "&output=embed";

  return (
    <div
      style={{
        background: "#0b1220",
        minHeight: "100vh",
        color: "white",
        fontFamily: "Arial",
        padding: 15,
        direction: isArabic ? "rtl" : "ltr",
      }}
    >
      {/* 🌍 LANGUAGES */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 10,
          marginBottom: 20,
          flexWrap: "wrap",
        }}
      >
        <button style={langBtn} onClick={() => setLang("en")}>
          EN
        </button>

        <button style={langBtn} onClick={() => setLang("fr")}>
          FR
        </button>

        <button style={langBtn} onClick={() => setLang("ar")}>
          AR
        </button>
      </div>

      {/* HEADER */}
      <div style={{ textAlign: "center" }}>
        <h1 style={{ color: "#00ff99" }}>🚗 {t.title}</h1>

        <p style={{ opacity: 0.7 }}>{t.subtitle}</p>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: 15,
            marginBottom: 10,
          }}
        >
          <div
            style={{
              background: "#c1272d",
              width: 90,
              height: 60,
              borderRadius: 8,
              position: "relative",
              boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                color: "#006233",
                fontSize: 28,
                fontWeight: "bold",
              }}
            >
              ★
            </div>
          </div>
        </div>
      </div>

      {/* FORM */}
      <div style={card}>
        <label>{t.departure}</label>

        <input
          style={input}
          list="cities"
          value={departure}
          onChange={(e) => setDeparture(e.target.value)}
          placeholder="Paris"
        />

        <label>{t.destination}</label>

        <input
          style={input}
          list="cities"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          placeholder="Tangier"
        />

        <datalist id="cities">
          {cities.map((city, index) => (
            <option key={index} value={city} />
          ))}
        </datalist>

        <label>{t.route}</label>

        <select
          style={input}
          value={routeType}
          onChange={(e) => setRouteType(e.target.value)}
        >
          <option value="balanced">{t.balanced}</option>

          <option value="fastest">{t.fastest}</option>

          <option value="cheapest">{t.cheapest}</option>
        </select>

        <label>{t.vehicle}</label>

        <select
          style={input}
          value={vehicleType}
          onChange={(e) => setVehicleType(e.target.value)}
        >
          <option value="diesel">{t.diesel}</option>

          <option value="gasoline">{t.gasoline}</option>

          <option value="hybrid">{t.hybrid}</option>
        </select>

        <button style={mainButton} onClick={calculateTrip}>
          {loading ? "Calculating..." : t.calculate}
        </button>
      </div>

      {/* MAP */}
      <div style={{ marginTop: 20 }}>
        <iframe
          title="map"
          src={mapUrl}
          width="100%"
          height="320"
          style={{
            border: "none",
            borderRadius: 14,
          }}
        />
      </div>

      {/* RESULTS */}
      {result && (
        <>
          <div style={card}>
            <h2>📊 {t.summary}</h2>

            <div style={resultItem}>
              📏 {t.distance}: <b>{result.distance} km</b>
            </div>

            <div style={resultItem}>
              ⏱️ {t.duration}: <b>{result.duration} h</b>
            </div>

            <div style={resultItem}>
              ⛽ {t.fuel}: <b>€{result.fuel}</b>
            </div>

            <div style={resultItem}>
              🛣️ {t.tolls}: <b>€{result.tolls}</b>
            </div>

            <div style={resultItem}>
              🚢 {t.ferry}: <b>€{result.ferry}</b>
            </div>

            {result.ferryRoute && (
              <div style={resultItem}>
                🚢 {t.ferryRoute}: <b>{result.ferryRoute}</b>
              </div>
            )}

            <hr
              style={{
                margin: "15px 0",
                opacity: 0.2,
              }}
            />

            <h2 style={{ color: "#00ff99" }}>
              💰 {t.total}: €{result.total}
            </h2>
          </div>

          {/* HOTELS */}
          <div style={card}>
            <h2>🏨 {t.hotels}</h2>

            {result.hotels.map((hotel, index) => (
              <div key={index} style={miniCard}>
                <b>{hotel.name}</b>

                <div>
                  {hotel.city} - {hotel.country}
                </div>

                <div>€{hotel.price} / night</div>
              </div>
            ))}
          </div>

          {/* MECHANICS */}
          <div style={card}>
            <h2>🛠️ {t.mechanics}</h2>

            {result.mechanics.map((mech, index) => (
              <div key={index} style={miniCard}>
                <b>{mech.name}</b>

                <div>
                  {mech.city} - {mech.country}
                </div>

                <div>{mech.service}</div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// 🎨 STYLES
const card = {
  background: "#121c2e",
  padding: 20,
  borderRadius: 16,
  marginTop: 20,
  maxWidth: 700,
  marginInline: "auto",
};

const miniCard = {
  background: "#0b1220",
  padding: 14,
  borderRadius: 12,
  marginTop: 12,
};

const input = {
  width: "100%",
  padding: 12,
  marginTop: 8,
  marginBottom: 16,
  borderRadius: 10,
  border: "1px solid #2d3748",
  background: "#0b1220",
  color: "white",
  fontSize: 16,
  boxSizing: "border-box",
};

const mainButton = {
  width: "100%",
  padding: 14,
  background: "#00ff99",
  color: "#000",
  border: "none",
  borderRadius: 12,
  fontWeight: "bold",
  cursor: "pointer",
  fontSize: 16,
};

const langBtn = {
  padding: "8px 16px",
  borderRadius: 10,
  border: "none",
  background: "#121c2e",
  color: "white",
  cursor: "pointer",
};

const resultItem = {
  marginTop: 10,
  fontSize: 17,
};
