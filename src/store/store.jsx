import { configureStore } from "@reduxjs/toolkit";
import WeatherApiSliceReducer from "../components/slice/WeatherApiSlice";

const store = configureStore({
  reducer: {
    weather: WeatherApiSliceReducer,
  },
});

export default store;
