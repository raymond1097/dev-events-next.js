import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, MapPin } from "lucide-react";

interface Props {
    title: string;
    image: string;
    slug: string;
    location: string;
    date: string;
    time: string;
}

const EventCard = ({ title, image, slug, location, date, time }: Props) => {
    return (
        <Link href={`/events/${slug}`} id="event-card">
            <Image 
                src={image} 
                alt={title} 
                width={410} 
                height={300} 
                className="poster" 
            />

            <div className="flex flex-row items-center gap-2">
                <MapPin size={14} />
                <p>{location}</p>
            </div>

            <p className="title">{title}</p>

            <div className="datetime">
                <div className="flex items-center gap-2">
                    <Calendar size={14} />
                    <p>{date}</p>
                </div>
                <div className="flex items-center gap-2">
                    <Clock size={14} />
                    <p>{time}</p>
                </div>
            </div>
        </Link>
    );
};

export default EventCard;