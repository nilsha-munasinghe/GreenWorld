export type CurrentWeather = {
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  weatherCode: number;
  isDay: boolean;
  description: string;
  icon: string;
};

function describeWeather(code: number, isDay: boolean) {
  if (code === 0) return { description: isDay ? 'Clear sky' : 'Clear night', icon: isDay ? '☀️' : '🌙' };
  if (code === 1) return { description: 'Mainly clear', icon: isDay ? '🌤️' : '🌙' };
  if (code === 2) return { description: 'Partly cloudy', icon: '⛅' };
  if (code === 3) return { description: 'Overcast', icon: '☁️' };
  if ([45, 48].includes(code)) return { description: 'Foggy', icon: '🌫️' };
  if ([51, 53, 55, 56, 57].includes(code)) return { description: 'Drizzle', icon: '🌦️' };
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return { description: 'Rainy', icon: '🌧️' };
  if ([71, 73, 75, 77, 85, 86].includes(code)) return { description: 'Snowfall', icon: '❄️' };
  if ([95, 96, 99].includes(code)) return { description: 'Thunderstorm', icon: '⛈️' };
  return { description: 'Changing conditions', icon: '🌿' };
}

export async function getCurrentWeather(
  latitude: number,
  longitude: number,
): Promise<CurrentWeather> {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,is_day,wind_speed_10m&timezone=auto`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Unable to load weather information');
  }

  const data = await response.json();
  const current = data.current;

  if (!current) {
    throw new Error('Weather information is unavailable');
  }

  const weatherDetails = describeWeather(
    current.weather_code,
    current.is_day === 1,
  );

  return {
    temperature: Math.round(current.temperature_2m),
    feelsLike: Math.round(current.apparent_temperature),
    humidity: current.relative_humidity_2m,
    windSpeed: Math.round(current.wind_speed_10m),
    weatherCode: current.weather_code,
    isDay: current.is_day === 1,
    ...weatherDetails,
  };
}
