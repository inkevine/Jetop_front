"use client";
import React, { useState, useEffect } from "react";

const endpoints = [
  { url: "http://localhost:8000/histogram", title: "Histogram of Overall Ratings" },
  { url: "http://localhost:8000/bar", title: "Bar Chart: Avg Rating by Aircraft" },
];

export default function Graphs() {

  const [images, setImages] = useState<Record<string, string>>({});

  useEffect(() => {
    const imgs: Record<string, string> = {};
    endpoints.forEach(({ url }) => {
      imgs[url] = `${url}?t=${Date.now()}`;
    });
    setImages(imgs);
  }, []);

  return (
    <main className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-2 text-gray-900">Airline Reviews Data Visualizations</h1>
      <div className="grid lg:grid-cols-2 gap-6">
        {endpoints.map(({ url, title }) => (
          <section key={url} className="bg-white rounded-xl shadow p-4">
            <h2 className="text-lg font-bold mb-4">{title}</h2>
            {images[url] ? (
              <img
                src={images[url]}
                alt={title}
                className="rounded-lg border border-gray-200 w-full"
              />
            ) : (
              <p>Loading chart...</p>
            )}
          </section>
        ))}
      </div>
    </main>
  );
}
