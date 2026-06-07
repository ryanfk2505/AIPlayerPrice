import React from "react";

interface SliderProps {
  id: string;
  label: string;
  min: number;
  max: number;
  value: number;
  onChange: (val: number) => void;
  suffix?: string;
}

export const SleekSlider: React.FC<SliderProps> = ({ id, label, min, max, value, onChange, suffix = "" }) => {
  return (
    <div className="flex flex-col gap-2 p-3 bg-gray-50 border border-gray-200 hover:border-black rounded-none transition-colors" id={`slider-container-${id}`}>
      <div className="flex justify-between items-center">
        <label htmlFor={id} className="font-mono text-[10px] font-bold text-gray-500 tracking-wider uppercase">
          {label}
        </label>
        <span className="font-mono text-xs font-bold text-black px-2 py-0.5 bg-gray-200 border border-gray-300 rounded-none">
          {value}
          {suffix}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1 bg-gray-200 appearance-none cursor-pointer accent-black focus:outline-none"
        style={{
          background: `linear-gradient(to right, #000000 0%, #000000 ${((value - min) / (max - min)) * 100}%, #e5e7eb ${((value - min) / (max - min)) * 100}%, #e5e7eb 100%)`
        }}
      />
    </div>
  );
};

interface NumberInputProps {
  id: string;
  label: string;
  min: number;
  max: number;
  value: number;
  onChange: (val: number) => void;
  step?: number;
  prefix?: string;
}

export const SleekNumberInput: React.FC<NumberInputProps> = ({ id, label, min, max, value, onChange, step = 1, prefix = "" }) => {
  return (
    <div className="flex flex-col gap-2 p-3 bg-gray-50 border border-gray-200 hover:border-black rounded-none transition-colors" id={`number-container-${id}`}>
      <label htmlFor={id} className="font-mono text-[10px] font-bold text-gray-500 tracking-wider uppercase">
        {label}
      </label>
      <div className="relative flex items-center">
        {prefix && (
          <span className="absolute left-3 font-mono text-neutral-400 font-bold select-none text-xs">
            {prefix}
          </span>
        )}
        <input
          id={id}
          type="number"
          min={min}
          max={max}
          value={value}
          step={step}
          onChange={(e) => {
            const val = Number(e.target.value);
            if (val >= min && val <= max) {
              onChange(val);
            } else if (e.target.value === "") {
              onChange(min);
            }
          }}
          className={`w-full bg-white text-black font-mono text-sm font-bold border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none py-1.5 ${prefix ? "pl-7" : "px-2"} pr-2 transition-colors`}
        />
      </div>
    </div>
  );
};

interface SelectProps {
  id: string;
  label: string;
  options: string[];
  value: string;
  onChange: (val: any) => void;
}

export const SleekSelect: React.FC<SelectProps> = ({ id, label, options, value, onChange }) => {
  return (
    <div className="flex flex-col gap-2 p-3 bg-gray-50 border border-gray-200 hover:border-black rounded-none transition-colors" id={`select-container-${id}`}>
      <label htmlFor={id} className="font-mono text-[10px] font-bold text-gray-500 tracking-wider uppercase">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-white text-black font-mono text-sm font-bold border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none py-1.5 px-3 appearance-none cursor-pointer select-chevron transition-colors"
      >
        {options.map((opt) => (
          <option key={opt} value={opt} className="bg-white text-black">
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
};
