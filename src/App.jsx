import { useEffect, useState } from "react";

export default function App() {
  const [fact, setFact] = useState("");
  const [translatedFact, setTranslatedFact] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchFact = async () => {
    try {
      setLoading(true);
      const res = await fetch("https://meowfacts.herokuapp.com");
      if (!res.ok) throw new Error("Gagal ambil data");
      const result = await res.json();
      const factText = result.data?.[0] ?? "";
      setFact(factText);
      await translateFact(factText);
    } catch (error) {
      console.error(error);
      setFact("Gagal mengambil fakta.");
      setTranslatedFact("—");
    } finally {
      setLoading(false);
    }
  };

  // Pakai MyMemory (GET, CORS friendly)
  const translateFact = async (text) => {
    try {
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
        text
      )}&langpair=en|id`;
      const res = await fetch(url);
      const data = await res.json();
      const t = data?.responseData?.translatedText;
      setTranslatedFact(t || "Terjemahan tidak tersedia.");
    } catch (e) {
      console.error("Gagal translate:", e);
      setTranslatedFact("Terjemahan gagal.");
    }
  };

  useEffect(() => {
    fetchFact();
  }, []);

  return (
    <div className="bg-amber-200 min-h-screen w-screen flex justify-center items-center">
      <div className="w-[300px] sm:w-[400px] bg-white p-5 rounded-sm shadow-lg">
        <h1 className="mb-3 text-lg font-extralight">Fakta Tentang 😹</h1>

        <span className="bg-amber-300 inline-block my-3 p-2 rounded">
          <i>{loading ? "Wait..." : `"${fact}"`}</i>
        </span>

        <p className="mt-2 text-sm text-gray-700 italic text-center">
          {loading ? "Tunggu..." : `"${translatedFact}"`}
        </p>

        <div className="flex items-center gap-2">
          <button
            onClick={fetchFact}
            disabled={loading}
            className="border px-4 py-2 bg-cyan-500 text-white rounded-sm mt-4 hover:bg-cyan-600 disabled:opacity-60 transition"
          >
            {loading ? "Please wait..." : "Cek"}
          </button>
          <a
            href="https://github.com/Iwan861" // ganti dengan link GitHub kamu
            target="_blank"
            rel="noopener noreferrer"
            className="bg-slate-400 p-2 rounded mt-4 flex items-center justify-center text-white hover:bg-slate-500 transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 16 16"
              fill="currentColor"
            >
              <path
                d="M8 0C3.58 0 0 3.58 0 8c0 
      3.54 2.29 6.53 5.47 7.59.4.07.55-.17
      .55-.38 0-.19-.01-.82-.01-1.49-2.01
      .37-2.53-.49-2.69-.94-.09-.23-.48
      -.94-.82-1.13-.28-.15-.68-.52-.01
      -.53.63-.01 1.08.58 1.23.82.72 1.21
      1.87.87 2.33.66.07-.52.28-.87.51
      -1.07-1.78-.2-3.64-.89-3.64-3.95 0
      -.87.31-1.59.82-2.15-.08-.2-.36
      -1.02.08-2.12 0 0 .67-.21 2.2.82
      .64-.18 1.32-.27 2-.27s1.36.09 2
      .27c1.53-1.04 2.2-.82 2.2-.82.44
      1.1.16 1.92.08 2.12.51.56.82 1.27
      .82 2.15 0 3.07-1.87 3.75-3.65 
      3.95.29.25.54.73.54 1.48 0 1.07
      -.01 1.93-.01 2.2 0 .21.15.46.55
      .38A8.01 8.01 0 0 0 16 8c0-4.42
      -3.58-8-8-8z"
              />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
