async function scrapeAnime() {
  const response = await fetch('https://www.animewitcher.com/');
  const data = await response.json();
  console.log(data);
}

scrapeAnime();
