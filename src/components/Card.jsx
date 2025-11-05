
// ! أحمر
// ? أزرق
// * أصفر
// TODO برتقالي

// MUI
import CloudIcon from "@mui/icons-material/Cloud";
import CircularProgress from "@mui/material/CircularProgress";

// REACT
import { useEffect, useState } from "react";
import "../App.css";
// EXTERNAL LIBRARIES
import moment from "moment";
import "moment/min/locales";
import { useTranslation } from "react-i18next";

// REDUX
import { useSelector, useDispatch } from "react-redux";
import { changeResult, fetchWeather } from "./slice/WeatherApiSlice";

export default function Card() {
  const dispatch = useDispatch();
  const temp = useSelector((state) => state.weather.weather);
  const isLoading = useSelector((state) => state.weather.isLoading);

  const { t, i18n } = useTranslation();
  let [lang, setLang] = useState("ar");
  let [date, setDate] = useState();
  const [isTransitioning, setIsTransitioning] = useState(false); // إضافة هذا السطر
  const cel = 273.15;

  function toggelLanguage() {
    setIsTransitioning(true); // بدء الانتقال

    setTimeout(() => {
      const newLang = lang === "en" ? "ar" : "en";
      setLang(newLang);
      i18n.changeLanguage(newLang);
      moment.locale(newLang);
      let date = moment().format("L");
      setDate(date);

      setIsTransitioning(false); // انتهاء الانتقال
    }, 250); // نصف مدة الانتقال
  }

  useEffect(() => {
    console.log("==========dispatching from weather component============");
    dispatch(fetchWeather());
    moment.locale("ar");
    let date = moment().format("LL");
    setDate(date);
  }, []);

  return (
    <div className="body">
      <div
        className={`card ${isTransitioning ? 'fade-out' : 'fade-in'}`}
        style={{ direction: lang === "en" ? "ltr" : "rtl" }}
      >
        {/* //! CARD HEADER */}
        <div className="card-header">
          <h1>{t("Gaza")}</h1>
          <p>{date}</p>
        </div>
        {/* //! ===CARD HEADER=== */}
        <hr />

        {/* //todo /* CARD BODY */}
        <div className="card-body">
          {/* //* RIGHT SIDE */}
          <div className="right-side">
            <div className="header-card-body">
              {isLoading ? (
                <CircularProgress style={{ color: "#fff" }} />
              ) : (
                <>
                  <p className="temp">{Math.round(temp.tempNum - cel)}</p>
                  <img src={temp.icon} alt="weather icon" />
                </>
              )}
            </div>

            {isLoading === "rejected" ? (
              "LOADING"
            ) : (
              <>
                <div className="temp-min-max">
                  <p className="temp-min">
                    {t("Min")} {Math.round(temp.min - cel)}
                  </p>
                  <div className="line"></div>
                  <p>
                    {t("Max")} {Math.round(temp.max - cel)}
                  </p>
                </div>
              </>
            )}

            <p className="borken">{t(temp.description)}</p>
          </div>
          {/* //* ===RIGHT SIDE=== */}
          <CloudIcon className="cloud-icon" />
        </div>
        {/* //todo ===CARD BODY=== */}

        <button className="lang" onClick={toggelLanguage}>
          {lang === "ar" ? "English" : "العربية"}
        </button>
      </div>
    </div>
  );
}