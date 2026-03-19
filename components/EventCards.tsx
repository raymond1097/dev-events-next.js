import Link from "next/link"
import Image from "next/image"
import { Calendar, Clock, MapPin } from "lucide-react"

interface Props {
  title: string
  image: string
  slug: string
  location: string
  date: string
  time: string
}

const EventCards = ({ title, image, slug, location, date, time }: Props) => {
  return (
    <Link href={`/events/${slug}`} id="event-card">
      <Image src={image} alt={title} width={410} height={300} className="poster"></Image>

      <div className="flex flex-row gap-2">
        <MapPin width={14} height={14}/>
        <p>{location}</p>
      </div>

      <p className="title">{title}</p>

      <div className="datetime">
        <div>
          <Calendar width={14} height={14}/>
          <p>{date}</p>
        </div>
        <div className="datetime">
          <Clock width={14} height={14}/>
          <p>{time}</p>
        </div>
      </div>
    </Link>
  )
}

export default EventCards