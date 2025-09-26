import "./App.css";
import "./i18n";

// react
import { useEffect, useState } from "react";

//external libraries
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import axios from "axios";
import { useTranslation } from "react-i18next";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";

const theme = createTheme({
  typography: {
    fontFamily: ["sans"],
  },
});

let cancelAxios = null;
function App() {
  const cityNames = [
    "Erbil",
    "Baghdad",
    "Istanbul",
    "Paris",
    "London",
    "Berlin",
    "Madrid",
    "Rome",
    "Cairo",
    "Riyadh",
    "Dubai",
    "Doha",
    "New York",
    "Los Angeles",
    "Toronto",
    "Moscow",
    "Beijing",
    "Tokyo",
    "Seoul",
    "Bangkok",
    "Jakarta",
    "Kuala Lumpur",
    "New Delhi",
    "Tehran",
    "Kabul",
    "Tunis",
    "Amman",
    "Damascus",
    "Ankara",
    "Baku",
    "Tbilisi",
    "Nairobi",
    "Buenos Aires",
    "Santiago",
    "Mexico City",
    "Washington, D.C.",
    "Canberra",
    "Wellington",
  ];

  const [local, setLocal] = useState("en");
  const { t, i18n } = useTranslation();
  const [fade, setFade] = useState(false);
  const [coordinate, setCoordinate] = useState({
    lon: "",
    lat: "",
  });
  const [selectedCity, setSelectedCity] = useState("");

  useEffect(() => {
    i18n.changeLanguage("en");
  }, []);

  function handelLanguageClick() {
    setFade(true);
    const newLang = local === "en" ? "ar" : "en";
    setLocal(newLang);
    i18n.changeLanguage(newLang);
    setTimeout(() => setFade(false), 500);
  }

  // Single state object for weather data
  const [weather, setWeather] = useState({
    city: "",
    time: "",
    temp: "",
    desc: "",
    min: "",
    max: "",
    icon: "",
  });

  // Helper to format API time and timezone
  function formatApiTime(dt, timezoneOffset, locale) {
    // dt is in seconds, timezoneOffset is in seconds
    const localTime = new Date((dt + timezoneOffset) * 1000);
    const options = { weekday: "long", hour: "2-digit", minute: "2-digit" };
    return localTime.toLocaleTimeString(
      locale === "ar" ? "ar-EG" : "en-US",
      options
    );
  }

  useEffect(() => {
    if (!selectedCity) return;

    axios(
      `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
        selectedCity
      )}&format=json`
    )
      .then((res) => {
        if (res.data.length > 0) {
          const location = res.data[0];
          setCoordinate({ lat: location.lat, lon: location.lon });
        } else {
          console.error("No location found");
        }
      })
      .catch((err) => {
        console.error("Nominatim error:", err);
      });
  }, [selectedCity]);

  useEffect(() => {
    if (!coordinate.lat || !coordinate.lon) return;

    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?lat=${coordinate.lat}&lon=${coordinate.lon}&appid=c41df291c9ed09ef056f1b3211cb9b0b&units=metric&lang=${local}`
      )
      .then((res) => {
        setWeather({
          city: res.data.name,
          time: formatApiTime(res.data.dt, res.data.timezone, local),
          temp: Math.round(res.data.main.temp),
          desc: res.data.weather[0].description,
          min: Math.round(res.data.main.temp_min),
          max: Math.round(res.data.main.temp_max),
          icon: res.data.weather[0].icon,
        });
      })
      .catch((err) => {
        console.error("Weather API error:", err);
      });
  }, [coordinate, local]);

  return (
    <>
      <ThemeProvider theme={theme}>
        <Container maxWidth="sm">
          <Autocomplete
            freeSolo
            disableClearable
            options={cityNames}
            onChange={(e, value) => setSelectedCity(value)}
            renderInput={(params) => (
              <TextField {...params} label={t("city name")} type="search" />
            )}
          />
          <div
            style={{
              height: "100vh",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {/*card*/}
            <div
              className={`smooth-transition card-container${
                fade ? " fade-in" : ""
              }`}
              style={{
                width: "100%",
                background: "#DED3C4",
                color: "#222",
                borderRadius: "15px",
                padding: "23px",
                boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.12)",
              }}
            >
              {/*content*/}
              <div>
                {/*c.ity & time */}
                <div
                  className="smooth-transition"
                  style={{
                    display: "flex",
                    alignItems: "end",
                    justifyContent: "start",
                  }}
                  dir={local === "ar" ? "rtl" : "ltr"}
                >
                  <Typography variant="h3" style={{ marginRight: "20px" }}>
                    {weather.city}
                  </Typography>
                  <Typography variant="h5" style={{ marginRight: "20px" }}>
                    {weather.time}
                  </Typography>
                </div>
                <hr></hr>
                {/*degree & discrption */}
                <div
                  className="smooth-transition"
                  style={{
                    display: "flex",
                    flexDirection: "row-reverse",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                  dir={local === "ar" ? "ltr" : "rtl"}
                >
                  {/* temp and min/max */}
                  <div style={{ flex: 1 }}>
                    <div>
                      <Typography variant="h1" style={{ textAlign: "end" }}>
                        {weather.temp}°
                      </Typography>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "end",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center" }}>
                        <h4>
                          {t("min")} : °{weather.min}
                        </h4>
                        <hr style={{ margin: "0px 20px", height: "20px" }} />
                        <h4>
                          {t("max")} : °{weather.max}
                        </h4>
                      </div>
                    </div>
                  </div>
                  {/* weather icon and description under it */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    {weather.icon && (
                      <img
                        src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
                        alt={weather.desc}
                        style={{
                          width: 200,
                          height: 200,
                          marginLeft: 16,
                          marginRight: 16,
                        }}
                      />
                    )}
                    <Typography variant="h6" style={{ marginTop: 8 }}>
                      {weather.desc}
                    </Typography>
                  </div>
                </div>
              </div>
            </div>
            <div
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "start",
                color: "white",
              }}
            >
              <Button
                variant="text"
                style={{
                  color: "#222",
                  marginTop: "17px",

                  boxShadow: "0 4px 16px 0 rgba(60, 60, 60, 0.18)",
                  transition: "box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                }}
                onClick={() => handelLanguageClick()}
              >
                {t("عربي")}
              </Button>
            </div>
          </div>
        </Container>
      </ThemeProvider>
    </>
  );
}

export default App;
