import React from "react";
import { PredictionResult } from "../types";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";
import { ShieldCheck, TrendingUp, AlertTriangle, FileText, Zap, Award } from "lucide-react";
import { motion } from "motion/react";

interface ScoutReportProps {
  predictionData: PredictionResult;
}

export const ScoutReport: React.FC<ScoutReportProps> = ({ predictionData }) => {
  const { model_name, metrics, prediction } = predictionData;
  const {
    valueM,
    valueEur,
    categoryBadge,
    rating,
    attributes,
    pros,
    cons,
    scoutCommentary,
    scoutingReport,
  } = prediction;

  // Prepare data for Recharts Radar
  const radarData = [
    { subject: "PAC", value: attributes.pace, fullMark: 100 },
    { subject: "SHO", value: attributes.shooting, fullMark: 100 },
    { subject: "PAS", value: attributes.passing, fullMark: 100 },
    { subject: "DRI", value: attributes.dribbling, fullMark: 100 },
    { subject: "DEF", value: attributes.defending, fullMark: 100 },
    { subject: "PHY", value: attributes.physicality, fullMark: 100 },
  ];

  // Map value to simple progress scale out of €200M (Kaggle max range)
  const progressPercent = Math.min(100, (valueM / 200) * 100);

  // Determine badge color theme based on player category
  const getBadgeColors = (badgeName: string) => {
    const badge = badgeName.toLowerCase();
    if (badge.includes("world")) {
      return {
        bg: "bg-black text-white",
        border: "border-black",
        label: "WORLD-CLASS SCOUT STATUS",
        glow: "shadow-sm"
      };
    } else if (badge.includes("top")) {
      return {
        bg: "bg-zinc-900 text-white",
        border: "border-zinc-800",
        label: "ELITE CATEGORY",
        glow: "shadow-sm"
      };
    } else if (badge.includes("quality")) {
      return {
        bg: "bg-gray-100 text-black",
        border: "border-gray-300",
        label: "FIRST ELEVEN SQUAD",
        glow: ""
      };
    } else if (badge.includes("rotation")) {
      return {
        bg: "bg-gray-50 text-gray-800",
        border: "border-gray-200",
        label: "ROTATION MATRIX",
        glow: ""
      };
    } else {
      return {
        bg: "bg-white text-gray-500",
        border: "border-gray-200",
        label: "DEVELOPMENT MATRIX",
        glow: ""
      };
    }
  };

  const badgeTheme = getBadgeColors(categoryBadge);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("en-IE", {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="bg-white border-2 border-black p-6 md:p-8 flex flex-col gap-8 relative overflow-hidden text-black"
      id="scout-report-dossier"
    >
      {/* Background brand watermarks omitted */}

      {/* Title block */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-black pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="font-mono text-[9px] text-black border-2 border-black px-1.5 py-0.5 font-bold tracking-widest uppercase">
              {model_name}
            </span>
          </div>
          <h2 className="text-4xl font-extrabold italic tracking-tight uppercase leading-none">
            Valuation Record
          </h2>
          <p className="font-mono text-[10px] text-gray-500 mt-1 uppercase tracking-widest font-semibold">
            System Confidence: R² {metrics.r2.toFixed(4)} | MAE: €{(metrics.mae_eur / 1e6).toFixed(2)}M
          </p>
        </div>
        <div className="flex items-center gap-2 font-mono text-[11px] text-black bg-gray-50 border border-gray-200 px-3 py-1.5 self-start md:self-auto font-bold">
          <FileText className="w-3.5 h-3.5 text-black" />
          DOSSIER ID: SL-{(valueEur % 100000).toString(16).toUpperCase()}
        </div>
      </div>

      {/* Main Stats / Value Hero Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left column: Estimated Market Value & Progress */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-gray-400 text-[10px] tracking-widest uppercase font-black">
              PROJECTED MARKET VALUATION
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-6xl md:text-7xl font-black text-black italic tracking-tighter leading-none">
                €{valueM.toFixed(2)}<span className="text-3xl font-extrabold text-gray-400">M</span>
              </span>
            </div>
            <span className="font-mono text-sm text-black font-extrabold tracking-tight">
              {formatCurrency(valueEur)} EUR
            </span>
          </div>

          {/* Athletic Performance Progress Slider */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center font-mono text-[10px] text-gray-500 font-bold">
              <span className="tracking-widest uppercase">MARKET TIER BANDWIDTH</span>
              <span>€{valueM.toFixed(1)}M / €200M</span>
            </div>
            <div className="w-full bg-gray-100 h-2 border border-gray-200 rounded-none relative overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="bg-black h-full"
              />
            </div>
          </div>

          {/* Big Scout commentary badge */}
          <div className={`p-5 border-2 ${badgeTheme.border} ${badgeTheme.bg} flex flex-col gap-1 transition-all duration-300 rounded-none`}>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] tracking-widest font-black uppercase tracking-[0.2em] opacity-80">
                {badgeTheme.label}
              </span>
              <Award className="w-4 h-4" />
            </div>
            <div className="text-xl font-black italic tracking-tight uppercase">
              {categoryBadge}
            </div>
          </div>

          {/* Headline Opinion quote */}
          <div className="border-l-4 border-black pl-4 py-1.5 bg-gray-50">
            <p className="font-mono text-[9px] text-gray-400 uppercase tracking-widest mb-0.5 font-black">
              Direct Recruiter Verdict
            </p>
            <p className="text-sm font-black text-black leading-snug tracking-wide uppercase italic">
              "{scoutCommentary}"
            </p>
          </div>
        </div>

        {/* Right column: Circular Overall Rating & Radar Metric */}
        <div className="lg:col-span-5 bg-gray-50 border border-gray-200 p-6 flex flex-col items-center justify-center relative min-h-[300px]">
          
          {/* Absolute layout for overall OVR Badge */}
          <div className="absolute top-4 left-4 flex flex-col items-start bg-white border border-gray-200 px-2 py-1">
            <span className="font-mono text-[9px] text-gray-400 tracking-wider font-extrabold uppercase">
              ATHLETE OVR
            </span>
            <span className="text-3xl font-black text-black italic leading-none">
              {rating}
            </span>
          </div>

          <div className="w-full h-[220px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis
                  dataKey="subject"
                  stroke="#4b5563"
                  tick={{ fontSize: 10, fontFamily: "monospace", fontWeight: "bold" }}
                />
                <Radar
                  name="Player attributes"
                  dataKey="value"
                  stroke="#000000"
                  fill="#000000"
                  fillOpacity={0.15}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Quick attribute tags inline */}
          <div className="w-full grid grid-cols-6 gap-1 border-t border-gray-200 pt-4 mt-2">
            {radarData.map((d) => (
              <div key={d.subject} className="flex flex-col items-center justify-center p-1 bg-white border border-gray-200">
                <span className="font-mono text-[9px] text-gray-400 font-extrabold">{d.subject}</span>
                <span className="font-mono text-xs text-black font-black italic">{d.value}</span>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Diagnostic Pros & Cons Bento Grid Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        <div className="bg-gray-50 border border-gray-200 p-5 flex flex-col gap-4">
          <div className="flex items-center gap-2 text-black">
            <TrendingUp className="w-4 h-4 text-black" />
            <h3 className="font-mono text-xs font-black tracking-wider uppercase text-black">
              Biometric Strengths (Pros)
            </h3>
          </div>
          <ul className="flex flex-col gap-2.5">
            {pros.map((pro, index) => (
              <li key={index} className="flex items-start gap-2.5 text-xs text-zinc-700">
                <span className="text-black mt-0.5 font-bold">✓</span>
                <span className="font-medium">{pro}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-gray-50 border border-gray-200 p-5 flex flex-col gap-4">
          <div className="flex items-center gap-2 text-zinc-500">
            <AlertTriangle className="w-4 h-4 text-zinc-700" />
            <h3 className="font-mono text-xs font-black tracking-wider uppercase text-black">
              Deficiencies (Cons)
            </h3>
          </div>
          <ul className="flex flex-col gap-2.5">
            {cons.map((con, index) => (
              <li key={index} className="flex items-start gap-2.5 text-xs text-zinc-600">
                <span className="text-zinc-500 mt-0.5 font-bold">⚠</span>
                <span className="font-medium">{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>



      {/* Footer copyright */}
      <div className="flex justify-between items-center text-[10px] font-mono text-gray-500 uppercase tracking-widest bg-gray-50 p-3 border border-gray-250">
        <span>© Performance Lab</span>
        <span className="italic">Scouting Approved</span>
      </div>

    </motion.div>
  );
};
