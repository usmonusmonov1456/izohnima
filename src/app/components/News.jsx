'use client'
import Link from "next/link";
import {useEffect, useState} from "react";

export function News() {
    const [data,setData] = useState([]);

    useEffect(() => {
        const getData = async () => {
            try {
                const res = await fetch("http://localhost:8888/docs#/");
                const result = await res.json();
                setData(result);
            } catch (error) {
                console.log(error);
            }
        };

        getData();
    }, []);
    return (
        <div className="news">
            {data.slice(0, 5).map((item) => (
                <Link href={`/news/${item.id}`} key={item.id} className="card-link">
                    <div className="card">
                        <img src={item.image} alt={item.title} />
                        <h6>{item.title}</h6>
                        <p>{item.description}</p>
                    </div>
                </Link>
            ))}
        </div>
    );
}