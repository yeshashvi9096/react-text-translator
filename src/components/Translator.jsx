import { useState } from "react";
import {
  FaGlobe,
  FaCopy,
  FaTrash,
  FaLanguage,
} from "react-icons/fa";
import Spinner from "./Spinner";
import languages from "../utils/languages";
import { translateText } from "../services/translateApi";

function Translator() {
  const [inputText, setInputText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [targetLanguage, setTargetLanguage] = useState("hi");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleTranslate = async () => {
    if (!inputText.trim()) {
      alert("Please enter some text.");
      return;
    }

    try {
      setLoading(true);

      const result = await translateText(
        inputText,
        targetLanguage
      );

      setTranslatedText(result);
    } catch (error) {
      alert("Translation failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!translatedText) return;

    await navigator.clipboard.writeText(translatedText);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  const handleClear = () => {
    setInputText("");
    setTranslatedText("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-white to-indigo-200 flex justify-center items-center p-6">

      <div className="w-full max-w-7xl bg-white rounded-3xl shadow-2xl overflow-hidden">

        {/* Header */}

        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-8">

          <div className="flex justify-center items-center gap-4">

            <FaGlobe className="text-5xl" />

            <div>

              <h1 className="text-4xl font-bold">
                Text Translator
              </h1>

              <p className="opacity-90 mt-1">
                Translate English into different Languages
              </p>

            </div>

          </div>

        </div>

        {/* Body */}

        <div className="p-8">

          {/* Language */}

          <div className="mb-8">

            <label className="flex items-center gap-2 text-gray-700 font-semibold mb-3">

              <FaLanguage />

              Target Language

            </label>

            <select
              value={targetLanguage}
              onChange={(e) =>
                setTargetLanguage(e.target.value)
              }
              className="w-full p-4 rounded-xl border border-gray-300 focus:ring-4 focus:ring-blue-200 outline-none transition"
            >
              {languages.map((language) => (
                <option
                  key={language.code}
                  value={language.code}
                >
                  {language.name}
                </option>
              ))}
            </select>

          </div>

          {/* Cards */}

          <div className="grid lg:grid-cols-2 gap-8">

            {/* Input */}

            <div className="bg-slate-50 rounded-2xl shadow-md p-6">

              <div className="flex justify-between items-center mb-4">

                <h2 className="font-bold text-xl">
                  🇺🇸 English Input
                </h2>

                <span className="text-gray-500 text-sm">
                  {inputText.length} characters
                </span>

              </div>

              <textarea
                rows={15}
                value={inputText}
                onChange={(e) =>
                  setInputText(e.target.value)
                }
                placeholder="Type something in English..."
                className="w-full p-4 rounded-xl border border-gray-300 resize-none focus:ring-4 focus:ring-blue-200 outline-none transition"
              />

            </div>

            {/* Output */}

            <div className="bg-slate-50 rounded-2xl shadow-md p-6">

              <h2 className="font-bold text-xl mb-4">
                🌍 Translation
              </h2>

              {loading ? (
                <div className="h-[360px] flex justify-center items-center">
                  <Spinner />
                </div>
              ) : (
                <textarea
                  rows={15}
                  value={translatedText}
                  readOnly
                  placeholder="Translation appears here..."
                  className="w-full p-4 rounded-xl border border-gray-300 resize-none bg-white"
                />
              )}

            </div>

          </div>

          {/* Buttons */}

          <div className="flex flex-wrap justify-center gap-5 mt-10">

            <button
              onClick={handleTranslate}
              disabled={loading}
              className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg transition disabled:bg-blue-300"
            >
              {loading ? "Translating..." : "🌐 Translate"}
            </button>

            <button
              onClick={handleCopy}
              disabled={!translatedText}
              className="flex items-center gap-2 px-8 py-4 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold shadow-lg transition disabled:bg-green-300"
            >
              <FaCopy />

              Copy
            </button>

            <button
              onClick={handleClear}
              className="flex items-center gap-2 px-8 py-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold shadow-lg transition"
            >
              <FaTrash />

              Clear
            </button>

          </div>

          {/* Toast */}

          {copied && (

            <div className="fixed bottom-8 right-8 bg-black text-white px-6 py-3 rounded-xl shadow-xl animate-pulse">

              ✅ Copied Successfully

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default Translator;