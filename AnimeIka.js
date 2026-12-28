async function scrapeAnime() {
  const response = await fetch('[https://anime-ik-production.up.railway.app/api/episodes/21/1]().');
  const data = await response.json();
  console.log(data);
}

scrapeAnime();
