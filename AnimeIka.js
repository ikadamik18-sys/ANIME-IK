async function scrapeAnime() {
  const response = await fetch('anime-ik-production.up.railway.app');
  const data = await response.json();
  console.log(data);
}

scrapeAnime();
