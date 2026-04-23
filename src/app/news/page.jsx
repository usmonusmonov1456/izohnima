import Image from "next/image";
import './page.css'
export default async function NewsPage() {
    const response = await fetch('http://localhost:8888/public/news');
    const data = await response.json();
    return (
        <div className="container">
            {data.data.map(item => <div   key={item.id} className={"card1"}>

                <Image src={item.image} alt={item.title} width={320} height={160} className="w-80 h-40"/>
                <h1>{item.title}</h1>
                <p>{item.date}</p>
            </div>)}
        </div>
    )
}