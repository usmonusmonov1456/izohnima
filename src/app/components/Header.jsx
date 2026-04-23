"use client";
import Link from "next/link";
import "./Header.css";

const Header = () => {
    return (
        <div className="header">
            <div className="brand">
                <h2>UzChess</h2>
            </div>

            <nav className="header-nav">
                <Link href="/">Asosiy</Link>
                <Link href="/news">Yangiliklar</Link>
            </nav>

            <div className="header-right">
                <input placeholder="Qidiruv..." />
            </div>
        </div>
    );
};

export default Header;