'use client'
import { ArrowDown } from "lucide-react"

const ExploreBtn = () => {
  return (
    <button type="button" id="explore-btn" className="mt-7 mx-auto" onClick={() => console.log("CLICK")}>
      <a href="#event">Explore Events
        <ArrowDown width={24} height={24} />
      </a>
    </button>
  )
}

export default ExploreBtn