// importを使って、config.jsからAPI_KEYを読み込む 
import { API_KEY } from './config.js';

//HTML 要素を取得
const form = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const errorMessageElement = document.getElementById("error-message");
const cityNameElement = document.getElementById("city-name");
const temperatureElement = document.getElementById("temperature");
const weatherDescriptionElement = document.getElementById("weather-description");
const weatherIconElement = document.getElementById("weather-icon");

// フォームの送信イベントを監視 
form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const city = cityInput.value.trim();
    if (!city) return;
    await fetchWeather(city);
});

// 天気データを取得するasync関数 
async function fetchWeather(city) {
    errorMessageElement.textContent = "";
    // URLを組み立てます 
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=ja`;

    try {
        // 組み立てたURLにfetch()でリクエストを送信し、Promiseが完了するのを待つ 
        const response = await fetch(url);
        // レスポンスが正常かどうかをチェック 
        // !response.okは、HTTPステータスコードが200番台以外の場合にtrueとなる 
        if (!response.ok) {
            // エラーレスポンスの場合は例外を投げる 
            throw new Error("都市が見つかりません。");
        }
        // レスポンスをJSON形式に変換し、Promiseが完了するのを待つ 
        const data = await response.json();

        //データをHTMLに反映
        cityNameElement.textContent = `${data.name}の天気`;
        temperatureElement.textContent = `${data.main.temp}℃`;
        weatherDescriptionElement.textContent = data.weather[0].description;
        weatherIconElement.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
        weatherIconElement.style.display = "inline";
    } catch (error) {
        console.error("天気データの取得に失敗しました：", error);
        errorMessageElement.textContent = error.message;
    }
}

