# 🎬 FilmLens  
> Discover movies you'll actually love — without the endless scrolling.

FilmLens is a modern movie discovery web app built with **React**, **Vite**, and **Appwrite**.  
It lets users search for films, view posters and details from The Movie Database (TMDB) API,  
and keeps track of popular searches using Appwrite’s serverless database.

---

## 🚀 Live Demo  
🌐 **[Visit FilmLens on Netlify](https://pascual-movie-app.netlify.app/)**  

---

## 🧠 Features
- 🔍 **Smart Movie Search** — fetches movie data via the TMDB API.  
- 📊 **Real-Time Analytics** — tracks how often each movie or search term appears using Appwrite’s database.  
- ⚙️ **Modern Stack** — fast, modular, and easily extendable for new features.  
- 🎨 **Responsive UI** — optimized for desktop and mobile using clean React components.  
- ☁️ **Deployed on Netlify** — automated builds and continuous deployment straight from GitHub.  

---

## 🧱 Tech Stack
- **Frontend**: React + Vite + TailwindCSS
- **Backend/Database**: Appwrite
- **API**: The Movie Database (TMDB)
- **Hosting**: Netlify

---

## ⚙️ How It Works
1. The user searches for a movie.
2. The app fetches data from the TMDB API.
3. Results are displayed instantly.
4. Each search triggers an **Appwrite database update** (adds or increments the search term count).
5. The frontend re-renders seamlessly with the updated data.
