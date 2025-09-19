"use client"
import { useState } from "react";

export default function Home() {
  const [name, setName] = useState("");
  const [guests, setGuests] = useState("");

  return (
    <main className="flex flex-col items-center justify-center text-center">
      {/* 1. Sayfa */}
      <section className="h-screen flex flex-col items-center justify-center bg-gradient-to-b from-pink-100 to-white">
        <h1 className="text-6xl font-serif text-gray-800">Tuğçe & Tayfur</h1>
        <p className="mt-4 text-lg text-gray-600">Düğün törenimizde sizlerle birlikte olmaktan mutluluk duyacağız.</p>
        <p className="mt-2 text-sm text-gray-500">Detaylar için aşağı kaydırınız.</p>
      </section>

      {/* 2. Sayfa */}
      <section className="h-screen flex flex-col items-center justify-center bg-gradient-to-b from-white to-pink-100">
        <h2 className="text-4xl font-serif text-pink-600">Düğün Bilgileri</h2>
        <p className="mt-4 text-lg text-gray-700">📍 Ezo Davet</p>
        <p className="text-gray-700">33, Denizköşkler, Dr. Sadık Ahmet Cd., 34315 Avcılar/İstanbul</p>
        <p className="mt-2 text-gray-700">📅 4 Ekim 2025 Cumartesi</p>
        <p className="text-gray-700">🕖 Saat: 19:00</p>
        <p className="text-gray-700">💍 Nikah: 19:15</p>
        <a 
          href="https://www.google.com/maps?q=Ezo+Davet+Avcılar"
          target="_blank"
          className="mt-4 inline-block bg-pink-300 text-white px-6 py-2 rounded-full shadow hover:bg-pink-400"
        >
          Yol Tarifi
        </a>
      </section>

      {/* 3. Sayfa */}
      <section 
        className="h-screen flex flex-col items-center justify-center bg-center bg-cover relative text-white"
        style={{ backgroundImage: "url('/ISTEME.jpg')" }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-30 backdrop-blur-sm"></div>
        <div className="relative z-10">
          <h2 className="text-4xl font-serif">Katılım Bilgisi</h2>
          <input
            type="text"
            placeholder="Adınız Soyadınız"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-4 p-2 rounded text-black"
          />
          <input
            type="number"
            placeholder="Katılımcı Sayısı"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="mt-2 p-2 rounded text-black"
          />
          <button className="mt-4 bg-pink-300 px-6 py-2 rounded-full shadow hover:bg-pink-400">
            Gönder
          </button>
        </div>
      </section>
    </main>
  )
}