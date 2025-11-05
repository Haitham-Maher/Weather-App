import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchWeather = createAsyncThunk(
  "weatherApi/fetchWeather",
  async () => {
    const response = await axios.get(
      "https://api.openweathermap.org/data/2.5/weather?lat=31.5&lon=34.47&appid=d489477dcd00e5eac3b43b430fedb512&lang=ar"
      
      // {
      //   cancelToken: new axios.CancelToken((cancel) => (cancelAxios = cancel)),
      // }
    );
    console.log(response);
    let tempNum = response.data.main.temp;
    let max = response.data.main.temp_max;
    let min = response.data.main.temp_min;
    let city = response.data.name;
    let description = response.data.weather[0].description;
    let responseIcon = response.data.weather[0].icon;

    return {
      city,
      max,
      min,
      description,
      tempNum,
      icon: `https://openweathermap.org/img/wn/${responseIcon}@2x.png`,
    };
  }
);
const weatherApiSlice = createSlice({
  name: "weatherApi",
  initialState: {
    result: "empty",
    weather: {},
    isLoading: false,
  },

  reducers: {
    changeResult: (state, action) => {
      state.result = "changed";
    },
  },
  extraReducers(bulder) {
    bulder
      .addCase(fetchWeather.pending, (state, action) => {
        state.isLoading = true;
      })

      .addCase(fetchWeather.fulfilled, (state, action) => {
        state.isLoading = false;
        state.weather = action.payload;
      })

      .addCase(fetchWeather.rejected, (state, action) => {
        state.isLoading = "rejected";
      });
  },
});

export const { changeResult } = weatherApiSlice.actions;
export default weatherApiSlice.reducer;
