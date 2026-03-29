import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [news, setNews] = useState([])
  const [showNews, setShowNews] = useState(false)
  const [summaries, setSummaries] = useState({})

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>

        <div>
          <h1>NovaNews — AI Powered News Dashboard</h1>
          <p>Welcome to my AI-powered News App</p>
        </div>

        <button
  className="counter"
  onClick={async () => {
    setShowNews(!showNews)

    try {
      const response = await fetch(
        "https://newsapi.org/v2/top-headlines?country=us&apiKey=965e614fdb5e4619b4df9fa7d9f956c4"
      )

      const data = await response.json()

      if (!data.articles || data.articles.length === 0) {
        throw new Error("No data")
      }

      setNews(data.articles)
    } catch (error) {
      console.log("Using fallback data")

      setNews([
        {
          title: "AI is transforming the world",
          description: "Artificial Intelligence is rapidly evolving across industries.",
          url: "#",
          urlToImage: "https://picsum.photos/300/200?1"
        },
        {
          title: "SpaceX launches new rocket",
          description: "SpaceX successfully launched another mission into orbit.",
          url: "#",
          urlToImage: "https://picsum.photos/300/200?2"
        },
        {
          title: "Climate change updates",
          description: "Scientists warn about increasing global temperatures.",
          url: "#",
          urlToImage: "https://picsum.photos/300/200?3"
        },
        {
          title: "Tech industry growth",
          description: "Startups and innovation are growing rapidly worldwide.",
          url: "#",
          urlToImage: "https://picsum.photos/300/200?4"
        }
      ])
    }
  }}
>
  {showNews ? "Hide News" : "Load News"}
</button>

        {showNews && (
          <div className="news-container">
            {news.map((item, index) => (
              <div key={index} className="news-card">
                {item.urlToImage && (
<img
  src={
    item.urlToImage
      ? item.urlToImage
      : "https://via.placeholder.com/300x200?text=News"
  }
  alt="news"
  style={{ width: "100%", borderRadius: "10px" }}
/>
          )}
                <h3>{item.title}</h3>
                <p>{item.description || "No description available"}</p>

                <a href={item.url} target="_blank" rel="noreferrer">
                  Read more
                </a>

                <button
                  onClick={() => {
                    const text =
                      item.description || item.title || "No content"

                    const summary =
                      text.split(" ").slice(0, 10).join(" ") + "..."

                    setSummaries((prev) => ({
                      ...prev,
                      [index]: summary
                    }))
                  }}
                >
                  {summaries[index] ? "Regenerate Summary" : "Get Summary"}
                </button>

                {/* ✅ Always visible summary section */}
                <p>
                  <strong>Summary:</strong>{" "}
                  {summaries[index]
                    ? summaries[index]
                    : "No summary yet"}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <h2>Documentation</h2>
        </div>
      </section>
    </>
  )
}

export default App