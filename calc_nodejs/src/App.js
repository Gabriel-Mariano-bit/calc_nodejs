import React, { useState } from "react";
import { FaWeight, FaRuler, FaLanguage } from "react-icons/fa";
import "./App.css";

function App() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [unit, setUnit] = useState("metric");
  const [language, setLanguage] = useState("pt");
  const [bmi, setBmi] = useState(null);

  const texts = {
    pt: {
      title: "Calculadora de IMC",
      weight: "Peso",
      height: "Altura",
      metric: "Métrico (kg, m)",
      imperial: "Imperial (lb, in)",
      calculate: "Calcular",
      result: "Seu IMC é:",
      classification: "Classificação:",
      underweight: "Abaixo do peso",
      normal: "Peso normal",
      overweight: "Sobrepeso",
      obese: "Obesidade",
      selectLang: "Idioma",
    },
    en: {
      title: "BMI Calculator",
      weight: "Weight",
      height: "Height",
      metric: "Metric (kg, m)",
      imperial: "Imperial (lb, in)",
      calculate: "Calculate",
      result: "Your BMI is:",
      classification: "Classification:",
      underweight: "Underweight",
      normal: "Normal weight",
      overweight: "Overweight",
      obese: "Obesity",
      selectLang: "Language",
    },
  };

  const t = texts[language];

  const calculateBMI = () => {
    if (!weight || !height) return;

    let bmiValue = 0;
    if (unit === "metric") {
      bmiValue = weight / (height * height);
    } else {
      bmiValue = (703 * weight) / (height * height);
    }

    setBmi(bmiValue.toFixed(2));
  };

  const getClassification = (bmiValue) => {
    if (!bmiValue) return "";
    if (bmiValue < 18.5) return t.underweight;
    if (bmiValue < 24.9) return t.normal;
    if (bmiValue < 29.9) return t.overweight;
    return t.obese;
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4">
      <div className="bg-gray-800 rounded-2xl shadow-2xl p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-4">{t.title}</h1>

        <div className="flex justify-between mb-4">
          <div className="flex items-center gap-2">
            <FaRuler />
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="bg-gray-700 text-white p-2 rounded"
            >
              <option value="metric">{t.metric}</option>
              <option value="imperial">{t.imperial}</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <FaLanguage />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-gray-700 text-white p-2 rounded"
            >
              <option value="pt">PT-BR</option>
              <option value="en">ENG</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <label className="flex items-center gap-2">
            <FaWeight />
            {t.weight}:
            <input
              type="number"
              className="bg-gray-700 text-white p-2 rounded w-full"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </label>

          <label className="flex items-center gap-2">
            <FaRuler />
            {t.height}:
            <input
              type="number"
              className="bg-gray-700 text-white p-2 rounded w-full"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />
          </label>

          <button
            onClick={calculateBMI}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg mt-4"
          >
            {t.calculate}
          </button>
        </div>

        {bmi && (
          <div className="mt-6 text-center">
            <p>
              {t.result} <span className="font-bold">{bmi}</span>
            </p>
            <p>
              {t.classification}{" "}
              <span className="font-semibold text-yellow-400">
                {getClassification(bmi)}
              </span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
