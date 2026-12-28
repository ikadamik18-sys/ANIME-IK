async function scrapeAnime() {
  const response = await fetch('رابط_الموقع');
  const data = await response.json();
  console.log(data);
}

scrapeAnime();
