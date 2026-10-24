'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  Battery, 
  Footprints, 
  Heart, 
  CloudRain, 
  Sun, 
  Moon, 
  CloudLightning, 
  CloudSnow, 
  CloudFog, 
  Bell, 
  Sliders, 
  Eye, 
  Sparkles, 
  RotateCcw,
  Shuffle,
  ExternalLink,
  Clock,
  EyeOff
} from 'lucide-react';
import {
  PublicDomainArtwork,
  getArtworksForState,
  getRandomArtworkForState,
} from '@/data/publicDomainArt';

export type WeatherState = 'sunny' | 'golden' | 'clear_night' | 'rain' | 'thunderstorm' | 'snow' | 'fog';
export type GlassTheme = 'obsidian' | 'frosted' | 'crystal';
export type ClockStyle = 'digital' | 'analog';

interface WatchSimulatorProps {
  initialWeather?: WeatherState;
  initialTheme?: GlassTheme;
}

export default function WatchSimulator({
  initialWeather = 'clear_night',
  initialTheme = 'obsidian',
}: WatchSimulatorProps) {
  // Time state
  const [time, setTime] = useState(new Date());
  const [is24Hour, setIs24Hour] = useState(false);
  const [clockStyle, setClockStyle] = useState<ClockStyle>('analog');

  // Sensor & Complication simulation states
  const [battery, setBattery] = useState(84);
  const [isCharging, setIsCharging] = useState(false);
  const [steps, setSteps] = useState(8420);
  const stepGoal = 10000;
  const [heartRate, setHeartRate] = useState(72);
  const [weather, setWeather] = useState<WeatherState>(initialWeather);
  const [rainChance, setRainChance] = useState(20);
  const [uvIndex, setUvIndex] = useState(3);
  const [notifications, setNotifications] = useState(2);
  const [glassTheme, setGlassTheme] = useState<GlassTheme>(initialTheme);
  const [forecastMode, setForecastMode] = useState<'hourly' | 'daily'>('hourly');
  const [isAodMode, setIsAodMode] = useState(false);
  const [blackBackground, setBlackBackground] = useState(false);

  // Public domain artwork state (randomly selected per weather state)
  const [showPublicDomainArt, setShowPublicDomainArt] = useState(true);
  const [activeArtwork, setActiveArtwork] = useState<PublicDomainArtwork>(() =>
    getArtworksForState(initialWeather)[0]
  );

  // Randomly pick an artwork on client mount & whenever weather state changes
  useEffect(() => {
    setActiveArtwork(getRandomArtworkForState(weather));
  }, [weather]);

  const handleShuffleArtwork = () => {
    setActiveArtwork((prev) => getRandomArtworkForState(weather, prev?.id));
  };

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Format hours and minutes
  const hours = is24Hour
    ? time.getHours().toString().padStart(2, '0')
    : ((time.getHours() % 12) || 12).toString().padStart(2, '0');
  const minutes = time.getMinutes().toString().padStart(2, '0');
  const seconds = time.getSeconds().toString().padStart(2, '0');
  const ampm = time.getHours() >= 12 ? 'PM' : 'AM';

  // Analog clock angles (matching WFF v2 AnalogClock)
  const secondAngle = time.getSeconds() * 6;
  const minuteAngle = time.getMinutes() * 6 + time.getSeconds() * 0.1;
  const hourAngle = (time.getHours() % 12) * 30 + time.getMinutes() * 0.5;

  // Weather profiles
  const weatherConfigs = {
    sunny: {
      label: 'Sunny / Clear Day',
      temp: '76°',
      highLow: 'H:81° L:56°',
      condition: 'Clear Sky',
      icon: <Sun className="w-6 h-6 text-amber-400 drop-shadow-[0_0_2px_#000] drop-shadow-[0_0_4px_#000]" />,
      bgGradient: 'from-sky-900 via-sky-950 to-obsidian-950',
      horizonGlow: '#f59e0b',
    },
    golden: {
      label: 'Golden Hour / Dawn',
      temp: '68°',
      highLow: 'H:74° L:52°',
      condition: 'Sunset Glow',
      icon: <Sun className="w-6 h-6 text-rose-400 drop-shadow-[0_0_2px_#000] drop-shadow-[0_0_4px_#000]" />,
      bgGradient: 'from-amber-950 via-rose-950 to-obsidian-950',
      horizonGlow: '#fb7185',
    },
    clear_night: {
      label: 'Clear Night (Noctiluca)',
      temp: '64°',
      highLow: 'H:72° L:50°',
      condition: 'Starlit Indigo',
      icon: <Moon className="w-6 h-6 text-cyan-300 drop-shadow-[0_0_2px_#000] drop-shadow-[0_0_4px_#000]" />,
      bgGradient: 'from-indigo-950 via-slate-950 to-obsidian-950',
      horizonGlow: '#00f0ff',
    },
    rain: {
      label: 'Rain & Drizzle',
      temp: '58°',
      highLow: 'H:62° L:54°',
      condition: 'Hydro Drizzle',
      icon: <CloudRain className="w-6 h-6 text-cyan-400 drop-shadow-[0_0_2px_#000] drop-shadow-[0_0_4px_#000]" />,
      bgGradient: 'from-cyan-950 via-slate-950 to-obsidian-950',
      horizonGlow: '#06b6d4',
    },
    thunderstorm: {
      label: 'Thunderstorm',
      temp: '65°',
      highLow: 'H:70° L:60°',
      condition: 'Severe Plasma',
      icon: <CloudLightning className="w-6 h-6 text-purple-400 animate-pulse drop-shadow-[0_0_2px_#000] drop-shadow-[0_0_4px_#000]" />,
      bgGradient: 'from-purple-950 via-slate-950 to-obsidian-950',
      horizonGlow: '#a855f7',
    },
    snow: {
      label: 'Snow & Ice',
      temp: '28°',
      highLow: 'H:32° L:22°',
      condition: 'Glacial Cryo',
      icon: <CloudSnow className="w-6 h-6 text-sky-300 drop-shadow-[0_0_2px_#000] drop-shadow-[0_0_4px_#000]" />,
      bgGradient: 'from-sky-950 via-slate-950 to-obsidian-950',
      horizonGlow: '#38bdf8',
    },
    fog: {
      label: 'Cloudy / Fog',
      temp: '54°',
      highLow: 'H:58° L:48°',
      condition: 'Dense Vapor',
      icon: <CloudFog className="w-6 h-6 text-slate-400 drop-shadow-[0_0_2px_#000] drop-shadow-[0_0_4px_#000]" />,
      bgGradient: 'from-slate-900 via-slate-950 to-obsidian-950',
      horizonGlow: '#64748b',
    },
  };

  const currentWeather = weatherConfigs[weather];
  const stateArtPool = getArtworksForState(weather);

  // Battery gauge color
  const getBatteryColor = () => {
    if (isCharging) return '#00e676';
    if (battery > 20) return '#4ade80';
    if (battery > 10) return '#f59e0b';
    return '#f43f5e';
  };

  // Glass card styles - Reduced opacities to enhance background art visibility
  const glassStyles = {
    obsidian: {
      bg: 'rgba(5, 8, 17, 0.32)',
      border: '1.5px solid rgba(0, 240, 255, 0.32)',
      shadow: '0 4px 20px rgba(0, 0, 0, 0.65)',
    },
    frosted: {
      bg: 'rgba(9, 13, 22, 0.18)',
      border: '1.5px solid rgba(255, 255, 255, 0.22)',
      shadow: '0 4px 15px rgba(0, 0, 0, 0.45)',
    },
    crystal: {
      bg: 'rgba(9, 13, 22, 0.08)',
      border: '1px solid rgba(255, 255, 255, 0.16)',
      shadow: '0 2px 10px rgba(0, 0, 0, 0.25)',
    },
  };

  const activeGlass = glassStyles[glassTheme];

  // Calculate SVG arc paths
  const describeArc = (x: number, y: number, radius: number, startAngle: number, endAngle: number) => {
    const polarToCartesian = (centerX: number, centerY: number, r: number, angleInDegrees: number) => {
      const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
      return {
        x: centerX + r * Math.cos(angleInRadians),
        y: centerY + r * Math.sin(angleInRadians),
      };
    };
    const start = polarToCartesian(x, y, radius, endAngle);
    const end = polarToCartesian(x, y, radius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
    return ['M', start.x, start.y, 'A', radius, radius, 0, largeArcFlag, 0, end.x, end.y].join(' ');
  };

  const batteryPct = Math.min(100, Math.max(0, battery));
  const batteryEndAngle = 280 + (64 * batteryPct) / 100;

  const stepsPct = Math.min(100, Math.max(0, (steps / stepGoal) * 100));
  const stepsEndAngle = 16 + (64 * stepsPct) / 100;

  const hrPct = Math.min(100, Math.max(0, ((heartRate - 40) / 140) * 100));
  const hrEndAngle = 196 + (64 * hrPct) / 100;

  const rainPct = Math.min(100, Math.max(0, rainChance));
  const rainEndAngle = 100 + (64 * rainPct) / 100;

  return (
    <section id="simulator" className="relative py-24 bg-obsidian-950 overflow-hidden">
      {/* Ambient background blur */}
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            <Sliders className="w-3.5 h-3.5 text-cyan-400" />
            <span>INTERACTIVE WEAR OS 5 SIMULATOR</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-cyber font-black tracking-tight text-white uppercase">
            LIVE WATCH FACE <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 glow-text-cyan">SANDBOX</span>
          </h2>

          <p className="text-slate-300 text-lg sm:text-xl">
            Experience the declarative Watch Face Format (WFF v2) geometry with randomly rotating <strong>Public Domain Celestial &amp; Meteorological Art</strong> under every weather state.
          </p>
        </div>

        {/* Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: The Watch Hardware Frame (450x450 display) */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center">
            
            {/* Wear OS Bezel Ring Hardware Frame */}
            <div className="relative p-6 rounded-full bg-gradient-to-b from-slate-700 via-slate-900 to-black shadow-2xl border-4 border-slate-800">
              
              {/* Outer Case Texture */}
              <div className="relative w-[340px] sm:w-[420px] h-[340px] sm:h-[420px] rounded-full overflow-hidden border-2 border-slate-700/80 shadow-inner bg-black">
                
                {/* Watch Canvas / Screen */}
                <div
                  className={`w-full h-full relative flex flex-col items-center justify-between p-4 transition-all duration-700 ${
                    isAodMode || blackBackground
                      ? 'bg-black text-slate-400'
                      : `bg-gradient-to-b ${currentWeather.bgGradient} text-white`
                  }`}
                >
                  {/* Randomly Selected Public Domain Artwork Layer (Enhanced opacity, softened vignette) */}
                  {!isAodMode && !blackBackground && showPublicDomainArt && activeArtwork && (
                    <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-full">
                      <Image
                        key={activeArtwork.id}
                        src={activeArtwork.src}
                        alt={activeArtwork.title}
                        fill
                        className="object-cover opacity-95 scale-105 transition-all duration-700"
                      />
                      {/* Softened radial vignette to let art shine through while preserving outer gauge contrast */}
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            'radial-gradient(circle at 50% 50%, rgba(5,8,17,0.0) 0%, rgba(5,8,17,0.05) 70%, rgba(3,6,12,0.50) 100%)',
                        }}
                      />
                    </div>
                  )}

                  {/* Atmospheric Glow at Horizon (hidden in AOD) */}
                  {!isAodMode && (
                    <div
                      className="absolute inset-x-0 bottom-0 h-40 opacity-30 blur-2xl pointer-events-none transition-colors duration-700"
                      style={{ backgroundColor: currentWeather.horizonGlow }}
                    />
                  )}

                  {/* Twinkling Stars (in Clear Night mode) */}
                  {!isAodMode && weather === 'clear_night' && (
                    <div className="absolute inset-0 pointer-events-none">
                      <span className="absolute top-16 left-28 w-1 h-1 bg-cyan-300 rounded-full animate-ping" />
                      <span className="absolute top-24 right-32 w-1.5 h-1.5 bg-cyan-200 rounded-full animate-pulse" />
                      <span className="absolute top-40 left-20 w-1 h-1 bg-white rounded-full opacity-80" />
                      <span className="absolute top-32 right-20 w-1.5 h-1.5 bg-sky-200 rounded-full animate-ping" />
                    </div>
                  )}

                  {/* Center Content Container (Digital vs Analog Layout) */}
                  {clockStyle === 'digital' ? (
                    /* DIGITAL CLOCK LAYOUT: Hero Weather Card, Digital Time, Forecast Strip */
                    <div className="relative z-10 flex-1 flex flex-col items-center justify-center space-y-2 w-full max-w-[280px]">
                      {/* Date Pill (Tap to Calendar) */}
                      <div className="px-3 py-0.5 rounded-full bg-black/50 border border-slate-700/60 text-[10px] font-mono text-slate-300 tracking-wider uppercase">
                        {time.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                      </div>

                      {/* Digital Clock Readout */}
                      <div className="flex items-baseline space-x-1 font-cyber font-black tracking-tight leading-none text-center">
                        <span className={`text-4xl sm:text-5xl ${isAodMode ? 'text-white' : 'text-slate-100 glow-text-cyan'}`}>
                          {hours}:{minutes}
                        </span>
                        {!isAodMode && (
                          <div className="flex flex-col text-left text-[10px] font-mono text-cyan-400 font-bold">
                            <span>{ampm}</span>
                            <span className="text-slate-400 text-[9px]">{seconds}s</span>
                          </div>
                        )}
                      </div>

                      {/* Hero Weather Card (Hidden in AOD to preserve <10% OPR) */}
                      {!isAodMode ? (
                        <div
                          className="w-full rounded-2xl p-2.5 backdrop-blur-md transition-all duration-300 border"
                          style={{
                            background: activeGlass.bg,
                            borderColor: activeGlass.border.split(' ')[2],
                            boxShadow: activeGlass.shadow,
                          }}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              {currentWeather.icon}
                              <div>
                                <div className="font-cyber font-bold text-base text-white leading-none">
                                  {currentWeather.temp}
                                </div>
                                <div className="text-[10px] text-slate-300 font-medium">
                                  {currentWeather.condition}
                                </div>
                              </div>
                            </div>

                            <div className="text-right text-[10px] font-mono text-slate-300 space-y-0.5">
                              <div className="text-slate-400">{currentWeather.highLow}</div>
                              <div className="text-amber-400 text-[9px] font-semibold">
                                {weather === 'clear_night' ? '🌕 Waxing Gibbous' : `☀️ UV ${uvIndex} • ${uvIndex > 5 ? 'High' : 'Low'}`}
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : (
                        /* AOD minimal indicator */
                        <div className="text-center pt-2 font-mono text-[10px] text-slate-500">
                          <span>AOD AMBIENT MODE // OPR &lt; 9.2%</span>
                        </div>
                      )}

                      {/* Dual-Mode Forecast Strip (Hidden in AOD) */}
                      {!isAodMode && (
                        <div
                          className="w-full rounded-xl px-2 py-1.5 backdrop-blur-sm border flex items-center justify-between text-[10px] font-mono"
                          style={{
                            background: activeGlass.bg,
                            borderColor: activeGlass.border.split(' ')[2],
                          }}
                        >
                          {forecastMode === 'hourly' ? (
                            <>
                              <div className="text-center">
                                <span className="text-slate-400 block text-[9px]">NOW</span>
                                <span className="font-bold text-white">{currentWeather.temp}</span>
                              </div>
                              <div className="text-slate-700">|</div>
                              <div className="text-center">
                                <span className="text-slate-400 block text-[9px]">+1H</span>
                                <span className="font-bold text-cyan-300">74° 💧10%</span>
                              </div>
                              <div className="text-slate-700">|</div>
                              <div className="text-center">
                                <span className="text-slate-400 block text-[9px]">+2H</span>
                                <span className="font-bold text-slate-300">70° 💧40%</span>
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="text-center">
                                <span className="text-slate-400 block text-[9px]">THU</span>
                                <span className="font-bold text-white">78°/54°</span>
                              </div>
                              <div className="text-slate-700">|</div>
                              <div className="text-center">
                                <span className="text-slate-400 block text-[9px]">FRI</span>
                                <span className="font-bold text-cyan-300">72°/50°</span>
                              </div>
                              <div className="text-slate-700">|</div>
                              <div className="text-center">
                                <span className="text-slate-400 block text-[9px]">SAT</span>
                                <span className="font-bold text-amber-300">80°/55°</span>
                              </div>
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  ) : (
                    /* ANALOG ASTROLABE LAYOUT: 8 Circular Gauge Sub-Dials beneath Analog Hands & Top Rim Gauges */
                    <div className="absolute inset-0 z-10 pointer-events-none select-none">
                      {/* Orbital Astrolabe Lattice Rings */}
                      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 450 450">
                        <circle
                          cx="225"
                          cy="225"
                          r="173"
                          fill="none"
                          stroke={isAodMode ? '#1e293b' : 'rgba(56, 189, 248, 0.22)'}
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="225"
                          cy="225"
                          r="126"
                          fill="none"
                          stroke={isAodMode ? '#0f172a' : 'rgba(148, 163, 184, 0.18)'}
                          strokeWidth="1"
                          strokeDasharray="3 5"
                        />
                        <circle
                          cx="225"
                          cy="225"
                          r="22"
                          fill="none"
                          stroke={isAodMode ? '#1e293b' : 'rgba(0, 240, 255, 0.28)'}
                          strokeWidth="1.5"
                        />
                        {!isAodMode && (
                          <>
                            {/* Upper-Left (~10:30) Digital Sub-Dial Sweep Arc (cx=154, cy=110, r=41) */}
                            <circle cx="154" cy="110" r="41" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="2.5" />
                            <path
                              d={describeArc(154, 110, 41, 0, Math.max(6, (Number(seconds) / 60) * 360))}
                              fill="none"
                              stroke="#00f0ff"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              opacity="0.8"
                            />
                            {/* Upper-Right (~1:30) Date Sub-Dial Month Progress Arc (cx=296, cy=110, r=41) */}
                            <circle cx="296" cy="110" r="41" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="2.5" />
                            <path
                              d={describeArc(296, 110, 41, 0, Math.max(12, (time.getDate() / 31) * 360))}
                              fill="none"
                              stroke="#c084fc"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              opacity="0.8"
                            />
                            {/* Top-Center 12 O'Clock Celestial Sub-Dial Solar Arc (cx=225, cy=60, r=27) */}
                            <circle cx="225" cy="60" r="27" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="2" />
                            <path
                              d={describeArc(225, 60, 27, 0, Math.max(15, ((time.getHours() + time.getMinutes() / 60) / 24) * 360))}
                              fill="none"
                              stroke="#fbbf24"
                              strokeWidth="2"
                              strokeLinecap="round"
                              opacity="0.8"
                            />
                            {/* 9 O'Clock HERO "NOW" Weather Dual Gauge Arcs (cx=110, cy=220, r=57) */}
                            <path d={describeArc(110, 220, 57, 200, 340)} fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="4" strokeLinecap="round" />
                            <path d={describeArc(110, 220, 57, 200, 305)} fill="none" stroke="#00f0ff" strokeWidth="4" strokeLinecap="round" opacity="0.9" />
                            <path d={describeArc(110, 220, 57, 20, 160)} fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="4" strokeLinecap="round" />
                            <path
                              d={describeArc(110, 220, 57, 20, 20 + Math.min(140, (rainChance / 100) * 140))}
                              fill="none"
                              stroke="#38bdf8"
                              strokeWidth="4"
                              strokeLinecap="round"
                              opacity="0.9"
                            />
                            {/* 3 O'Clock HERO Solar UV / Lunar & Atmosphere Dual Gauge Arcs (cx=340, cy=220, r=57) */}
                            <path d={describeArc(340, 220, 57, 200, 340)} fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="4" strokeLinecap="round" />
                            <path
                              d={describeArc(340, 220, 57, 200, 200 + Math.min(140, (rainChance / 100) * 140))}
                              fill="none"
                              stroke="#38bdf8"
                              strokeWidth="4"
                              strokeLinecap="round"
                              opacity="0.9"
                            />
                            <path d={describeArc(340, 220, 57, 20, 160)} fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="4" strokeLinecap="round" />
                            <path
                              d={describeArc(340, 220, 57, 20, 20 + (weather === 'clear_night' ? 115 : Math.min(140, (uvIndex / 11) * 140)))}
                              fill="none"
                              stroke={weather === 'clear_night' ? '#c084fc' : '#fbbf24'}
                              strokeWidth="4"
                              strokeLinecap="round"
                              opacity="0.9"
                            />
                            {/* Bottom Triad: 3 Future Weather Forecast Sub-Dial Gauge Rings */}
                            <circle cx="148" cy="325" r="35" fill="none" stroke="rgba(56,189,248,0.45)" strokeWidth="2.5" />
                            <circle cx="225" cy="350" r="35" fill="none" stroke="rgba(96,165,250,0.45)" strokeWidth="2.5" />
                            <circle cx="302" cy="325" r="35" fill="none" stroke="rgba(129,140,248,0.45)" strokeWidth="2.5" />
                          </>
                        )}
                      </svg>

                  {/* Analog Clock Hands SVG Layer (Rendered in Analog Mode) */}
                  {clockStyle === 'analog' && (
                    <svg
                      className="absolute inset-0 w-full h-full pointer-events-none z-0"
                      viewBox="0 0 450 450"
                    >
                      {/* 12 Hour Dial Ticks */}
                      <g opacity="0.35">
                        {Array.from({ length: 12 }).map((_, i) => {
                          const angle = i * 30;
                          const rad = ((angle - 90) * Math.PI) / 180;
                          const x1 = 225 + 174 * Math.cos(rad);
                          const y1 = 225 + 174 * Math.sin(rad);
                          const x2 = 225 + 184 * Math.cos(rad);
                          const y2 = 225 + 184 * Math.sin(rad);
                          return (
                            <line
                              key={i}
                              x1={x1}
                              y1={y1}
                              x2={x2}
                              y2={y2}
                              stroke={i % 3 === 0 ? '#00f0ff' : '#94a3b8'}
                              strokeWidth={i % 3 === 0 ? '2.5' : '1.5'}
                              strokeLinecap="round"
                            />
                          );
                        })}
                      </g>

                      {/* Hour Hand */}
                      <g transform={`rotate(${hourAngle} 225 225)`}>
                        <path
                          d="M 221 225 L 222.5 125 L 225 112 L 227.5 125 L 229 225 Z"
                          fill="rgba(0,0,0,0.6)"
                          transform="translate(2, 3)"
                        />
                        <path
                          d="M 221 225 L 222.5 125 L 225 112 L 227.5 125 L 229 225 Z"
                          fill="#f1f5f9"
                          stroke="#00f0ff"
                          strokeWidth="1.2"
                        />
                        <line
                          x1="225"
                          y1="130"
                          x2="225"
                          y2="210"
                          stroke="#00f0ff"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                      </g>

                      {/* Minute Hand */}
                      <g transform={`rotate(${minuteAngle} 225 225)`}>
                        <path
                          d="M 222 225 L 223.5 70 L 225 58 L 226.5 70 L 228 225 Z"
                          fill="rgba(0,0,0,0.6)"
                          transform="translate(2, 4)"
                        />
                        <path
                          d="M 222 225 L 223.5 70 L 225 58 L 226.5 70 L 228 225 Z"
                          fill="#ffffff"
                          stroke="#38bdf8"
                          strokeWidth="1.2"
                        />
                        <line
                          x1="225"
                          y1="75"
                          x2="225"
                          y2="215"
                          stroke="#38bdf8"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </g>

                      {/* Second Hand (Sweeping needle, hidden in AOD) */}
                      {!isAodMode && (
                        <g transform={`rotate(${secondAngle} 225 225)`}>
                          <line
                            x1="225"
                            y1="260"
                            x2="225"
                            y2="42"
                            stroke="#00f0ff"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            filter="drop-shadow(0 0 4px #00f0ff)"
                          />
                          <circle cx="225" cy="245" r="3.5" fill="#00f0ff" />
                          <circle cx="225" cy="80" r="3" fill="#00f0ff" />
                        </g>
                      )}

                      {/* Center Cap / Jewel */}
                      <circle
                        cx="225"
                        cy="225"
                        r="7.5"
                        fill="#050811"
                        stroke="#00f0ff"
                        strokeWidth="2"
                        filter="drop-shadow(0 0 5px rgba(0, 240, 255, 0.6))"
                      />
                      <circle cx="225" cy="225" r="3" fill="#00f0ff" />
                    </svg>
                  )}

                      {/* 1. UPPER-LEFT (~10:30) SUB-DIAL: Digital Clock (x=108, y=64, 92x92 on 450 grid) */}
                      <div
                        className="absolute rounded-full flex flex-col items-center justify-center backdrop-blur-[1px] border border-cyan-400/25"
                        style={{
                          left: '24.0%',
                          top: '14.22%',
                          width: '20.44%',
                          height: '20.44%',
                          background: isAodMode ? 'rgba(5, 8, 17, 0.7)' : 'rgba(5, 8, 17, 0.08)',
                        }}
                      >
                        <span className="text-[9.5px] sm:text-[11px] font-mono text-white font-bold uppercase tracking-widest leading-none [text-shadow:_-3px_-3px_0_#000,_3px_-3px_0_#000,_-3px_3px_0_#000,_3px_3px_0_#000,_-3px_0_0_#000,_3px_0_0_#000,_0_-3px_0_#000,_0_3px_0_#000,_-2px_-2px_0_#000,_2px_-2px_0_#000,_-2px_2px_0_#000,_2px_2px_0_#000,_0_2px_6px_rgba(0,0,0,0.95)]">
                          {is24Hour ? '24H' : ampm}
                        </span>
                        <span className="font-cyber font-black text-lg sm:text-xl text-white tracking-tight leading-tight [text-shadow:_-4px_-4px_0_#000,_4px_-4px_0_#000,_-4px_4px_0_#000,_4px_4px_0_#000,_-4px_0_0_#000,_4px_0_0_#000,_0_-4px_0_#000,_0_4px_0_#000,_-2.5px_-2.5px_0_#000,_2.5px_-2.5px_0_#000,_-2.5px_2.5px_0_#000,_2.5px_2.5px_0_#000,_0_3px_8px_rgba(0,0,0,0.95)]">
                          {hours}:{minutes}
                        </span>
                        {!isAodMode && (
                          <span className="text-[10.5px] sm:text-[12px] font-mono text-white font-bold leading-none [text-shadow:_-3px_-3px_0_#000,_3px_-3px_0_#000,_-3px_3px_0_#000,_3px_3px_0_#000,_-3px_0_0_#000,_3px_0_0_#000,_0_-3px_0_#000,_0_3px_0_#000,_-2px_-2px_0_#000,_2px_-2px_0_#000,_-2px_2px_0_#000,_2px_2px_0_#000,_0_2px_6px_rgba(0,0,0,0.95)]">:{seconds}s</span>
                        )}
                      </div>

                      {/* 2. UPPER-RIGHT (~1:30) SUB-DIAL: Circular Date Calendar Pod (x=250, y=64, 92x92 on 450 grid) */}
                      <div
                        className="absolute rounded-full flex flex-col items-center justify-center backdrop-blur-[1px] border border-purple-400/25"
                        style={{
                          left: '55.56%',
                          top: '14.22%',
                          width: '20.44%',
                          height: '20.44%',
                          background: isAodMode ? 'rgba(5, 8, 17, 0.7)' : 'rgba(5, 8, 17, 0.08)',
                        }}
                      >
                        <span className="text-[9.5px] sm:text-[11px] font-mono text-white font-bold uppercase tracking-widest leading-none [text-shadow:_-3px_-3px_0_#000,_3px_-3px_0_#000,_-3px_3px_0_#000,_3px_3px_0_#000,_-3px_0_0_#000,_3px_0_0_#000,_0_-3px_0_#000,_0_3px_0_#000,_-2px_-2px_0_#000,_2px_-2px_0_#000,_-2px_2px_0_#000,_2px_2px_0_#000,_0_2px_6px_rgba(0,0,0,0.95)]">
                          {time.toLocaleDateString('en-US', { weekday: 'short' })}
                        </span>
                        <span className="font-cyber font-black text-lg sm:text-xl text-white leading-tight [text-shadow:_-4px_-4px_0_#000,_4px_-4px_0_#000,_-4px_4px_0_#000,_4px_4px_0_#000,_-4px_0_0_#000,_4px_0_0_#000,_0_-4px_0_#000,_0_4px_0_#000,_-2.5px_-2.5px_0_#000,_2.5px_-2.5px_0_#000,_-2.5px_2.5px_0_#000,_2.5px_2.5px_0_#000,_0_3px_8px_rgba(0,0,0,0.95)]">
                          {String(time.getDate()).padStart(2, '0')}
                        </span>
                        <span className="text-[9.5px] sm:text-[11px] font-mono text-white font-bold uppercase leading-none [text-shadow:_-3px_-3px_0_#000,_3px_-3px_0_#000,_-3px_3px_0_#000,_3px_3px_0_#000,_-3px_0_0_#000,_3px_0_0_#000,_0_-3px_0_#000,_0_3px_0_#000,_-2px_-2px_0_#000,_2px_-2px_0_#000,_-2px_2px_0_#000,_2px_2px_0_#000,_0_2px_6px_rgba(0,0,0,0.95)]">
                          {time.toLocaleDateString('en-US', { month: 'short' })}
                        </span>
                      </div>

                      {/* 3. TOP-CENTER 12 O'CLOCK SUB-DIAL: Celestial / Sun & Moon Complication (x=193, y=28, 64x64) */}
                      {!isAodMode && (
                        <div
                          className="absolute rounded-full flex flex-col items-center justify-center backdrop-blur-[1px]"
                          style={{
                            left: '42.89%',
                            top: '6.22%',
                            width: '14.22%',
                            height: '14.22%',
                            background: 'rgba(5, 8, 17, 0.08)',
                          }}
                        >
                          <span className="text-[9.5px] sm:text-[11px] font-mono text-white font-bold leading-none [text-shadow:_-3px_-3px_0_#000,_3px_-3px_0_#000,_-3px_3px_0_#000,_3px_3px_0_#000,_-3px_0_0_#000,_3px_0_0_#000,_0_-3px_0_#000,_0_3px_0_#000,_-2px_-2px_0_#000,_2px_-2px_0_#000,_-2px_2px_0_#000,_2px_2px_0_#000,_0_2px_6px_rgba(0,0,0,0.95)]">
                            {weather === 'clear_night' ? '🌕 LUN' : '☀️ SOL'}
                          </span>
                          <span className="text-[10.5px] sm:text-[12px] font-mono text-white font-bold leading-tight mt-0.5 [text-shadow:_-3px_-3px_0_#000,_3px_-3px_0_#000,_-3px_3px_0_#000,_3px_3px_0_#000,_-3px_0_0_#000,_3px_0_0_#000,_0_-3px_0_#000,_0_3px_0_#000,_-2px_-2px_0_#000,_2px_-2px_0_#000,_-2px_2px_0_#000,_2px_2px_0_#000,_0_2px_6px_rgba(0,0,0,0.95)]">
                            6:48P
                          </span>
                        </div>
                      )}

                      {/* 4. 9 O'CLOCK HERO "NOW" WEATHER DIAL (x=48, y=158, 124x124 — MUCH BIGGER) */}
                      {!isAodMode && (
                        <div
                          className="absolute rounded-full flex flex-col items-center justify-center backdrop-blur-[1px] border border-cyan-400/30"
                          style={{
                            left: '10.67%',
                            top: '35.11%',
                            width: '27.56%',
                            height: '27.56%',
                            background: 'rgba(5, 8, 17, 0.10)',
                          }}
                        >
                          <span className="text-[8.5px] sm:text-[10px] font-mono text-white font-bold tracking-widest uppercase leading-none [text-shadow:_-3px_-3px_0_#000,_3px_-3px_0_#000,_-3px_3px_0_#000,_3px_3px_0_#000,_-3px_0_0_#000,_3px_0_0_#000,_0_-3px_0_#000,_0_3px_0_#000,_-2px_-2px_0_#000,_2px_-2px_0_#000,_-2px_2px_0_#000,_2px_2px_0_#000,_0_2px_6px_rgba(0,0,0,0.95)]">
                            NOW
                          </span>
                          <div className="scale-75 -my-1">{currentWeather.icon}</div>
                          <span className="font-cyber font-black text-lg sm:text-2xl text-white leading-none [text-shadow:_-4px_-4px_0_#000,_4px_-4px_0_#000,_-4px_4px_0_#000,_4px_4px_0_#000,_-4px_0_0_#000,_4px_0_0_#000,_0_-4px_0_#000,_0_4px_0_#000,_-2.5px_-2.5px_0_#000,_2.5px_-2.5px_0_#000,_-2.5px_2.5px_0_#000,_2.5px_2.5px_0_#000,_0_3px_8px_rgba(0,0,0,0.95)]">
                            {currentWeather.temp}
                          </span>
                          <span className="text-[9.5px] sm:text-[11px] font-mono text-white font-bold truncate max-w-[88px] leading-tight [text-shadow:_-3px_-3px_0_#000,_3px_-3px_0_#000,_-3px_3px_0_#000,_3px_3px_0_#000,_-3px_0_0_#000,_3px_0_0_#000,_0_-3px_0_#000,_0_3px_0_#000,_-2px_-2px_0_#000,_2px_-2px_0_#000,_-2px_2px_0_#000,_2px_2px_0_#000,_0_2px_6px_rgba(0,0,0,0.95)]">
                            {currentWeather.condition}
                          </span>
                          <span className="text-[9.5px] sm:text-[11px] font-mono text-white font-bold leading-none [text-shadow:_-3px_-3px_0_#000,_3px_-3px_0_#000,_-3px_3px_0_#000,_3px_3px_0_#000,_-3px_0_0_#000,_3px_0_0_#000,_0_-3px_0_#000,_0_3px_0_#000,_-2px_-2px_0_#000,_2px_-2px_0_#000,_-2px_2px_0_#000,_2px_2px_0_#000,_0_2px_6px_rgba(0,0,0,0.95)]">
                            {currentWeather.highLow}
                          </span>
                        </div>
                      )}

                      {/* 5. 3 O'CLOCK HERO SOLAR UV / LUNAR & ATMOSPHERE DIAL (x=278, y=158, 124x124 — MUCH BIGGER) */}
                      {!isAodMode && (
                        <div
                          className="absolute rounded-full flex flex-col items-center justify-center backdrop-blur-[1px] border border-amber-400/30"
                          style={{
                            left: '61.78%',
                            top: '35.11%',
                            width: '27.56%',
                            height: '27.56%',
                            background: 'rgba(5, 8, 17, 0.10)',
                          }}
                        >
                          <div className="text-lg sm:text-2xl leading-none mb-0.5 [text-shadow:_-2px_-2px_0_#000,_2px_-2px_0_#000,_-2px_2px_0_#000,_2px_2px_0_#000,_0_2px_5px_#000]">
                            {weather === 'clear_night' ? '🌕' : '☀️'}
                          </div>
                          <span className="font-cyber font-black text-lg sm:text-xl text-white leading-none [text-shadow:_-4px_-4px_0_#000,_4px_-4px_0_#000,_-4px_4px_0_#000,_4px_4px_0_#000,_-4px_0_0_#000,_4px_0_0_#000,_0_-4px_0_#000,_0_4px_0_#000,_-2.5px_-2.5px_0_#000,_2.5px_-2.5px_0_#000,_-2.5px_2.5px_0_#000,_2.5px_2.5px_0_#000,_0_3px_8px_rgba(0,0,0,0.95)]">
                            {weather === 'clear_night' ? 'WAXING' : `UV ${uvIndex}`}
                          </span>
                          <span className="text-[9.5px] sm:text-[11px] font-mono text-white font-bold leading-tight mt-0.5 [text-shadow:_-3px_-3px_0_#000,_3px_-3px_0_#000,_-3px_3px_0_#000,_3px_3px_0_#000,_-3px_0_0_#000,_3px_0_0_#000,_0_-3px_0_#000,_0_3px_0_#000,_-2px_-2px_0_#000,_2px_-2px_0_#000,_-2px_2px_0_#000,_2px_2px_0_#000,_0_2px_6px_rgba(0,0,0,0.95)]">
                            {weather === 'clear_night'
                              ? 'DAY 14/28 • 84%'
                              : uvIndex <= 2
                              ? 'LOW • SAFE'
                              : uvIndex <= 5
                              ? 'MODERATE'
                              : 'HIGH UV'}
                          </span>
                          <span className="text-[9.5px] sm:text-[11px] font-mono text-white font-bold leading-none mt-0.5 [text-shadow:_-3px_-3px_0_#000,_3px_-3px_0_#000,_-3px_3px_0_#000,_3px_3px_0_#000,_-3px_0_0_#000,_3px_0_0_#000,_0_-3px_0_#000,_0_3px_0_#000,_-2px_-2px_0_#000,_2px_-2px_0_#000,_-2px_2px_0_#000,_2px_2px_0_#000,_0_2px_6px_rgba(0,0,0,0.95)]">
                            💧{rainChance}% RAIN
                          </span>
                        </div>
                      )}

                      {/* 6. BOTTOM TRIAD POD 1 (~7 O'CLOCK: +1H / Day+1) (x=110, y=287, 76x76) */}
                      {!isAodMode && (
                        <div
                          className="absolute rounded-full flex flex-col items-center justify-center backdrop-blur-[1px]"
                          style={{
                            left: '24.44%',
                            top: '63.78%',
                            width: '16.89%',
                            height: '16.89%',
                            background: 'rgba(5, 8, 17, 0.08)',
                          }}
                        >
                          <span className="text-[9.5px] sm:text-[11px] font-mono text-white font-bold leading-none [text-shadow:_-3px_-3px_0_#000,_3px_-3px_0_#000,_-3px_3px_0_#000,_3px_3px_0_#000,_-3px_0_0_#000,_3px_0_0_#000,_0_-3px_0_#000,_0_3px_0_#000,_-2px_-2px_0_#000,_2px_-2px_0_#000,_-2px_2px_0_#000,_2px_2px_0_#000,_0_2px_6px_rgba(0,0,0,0.95)]">
                            {forecastMode === 'hourly' ? '+1H' : 'THU'}
                          </span>
                          <span className="text-lg sm:text-xl font-cyber font-bold text-white leading-tight [text-shadow:_-4px_-4px_0_#000,_4px_-4px_0_#000,_-4px_4px_0_#000,_4px_4px_0_#000,_-4px_0_0_#000,_4px_0_0_#000,_0_-4px_0_#000,_0_4px_0_#000,_-2.5px_-2.5px_0_#000,_2.5px_-2.5px_0_#000,_-2.5px_2.5px_0_#000,_2.5px_2.5px_0_#000,_0_3px_8px_rgba(0,0,0,0.95)]">
                            {forecastMode === 'hourly' ? '74°' : '78°'}
                          </span>
                          <span className="text-[9.5px] sm:text-[11px] font-mono text-white font-bold leading-none [text-shadow:_-3px_-3px_0_#000,_3px_-3px_0_#000,_-3px_3px_0_#000,_3px_3px_0_#000,_-3px_0_0_#000,_3px_0_0_#000,_0_-3px_0_#000,_0_3px_0_#000,_-2px_-2px_0_#000,_2px_-2px_0_#000,_-2px_2px_0_#000,_2px_2px_0_#000,_0_2px_6px_rgba(0,0,0,0.95)]">
                            {forecastMode === 'hourly' ? '💧10%' : 'L:54°'}
                          </span>
                        </div>
                      )}

                      {/* 7. BOTTOM TRIAD POD 2 (6 O'CLOCK CENTER: +2H / Day+2) (x=187, y=312, 76x76) */}
                      {!isAodMode && (
                        <div
                          className="absolute rounded-full flex flex-col items-center justify-center backdrop-blur-[1px]"
                          style={{
                            left: '41.56%',
                            top: '69.33%',
                            width: '16.89%',
                            height: '16.89%',
                            background: 'rgba(5, 8, 17, 0.08)',
                          }}
                        >
                          <span className="text-[9.5px] sm:text-[11px] font-mono text-white font-bold leading-none [text-shadow:_-3px_-3px_0_#000,_3px_-3px_0_#000,_-3px_3px_0_#000,_3px_3px_0_#000,_-3px_0_0_#000,_3px_0_0_#000,_0_-3px_0_#000,_0_3px_0_#000,_-2px_-2px_0_#000,_2px_-2px_0_#000,_-2px_2px_0_#000,_2px_2px_0_#000,_0_2px_6px_rgba(0,0,0,0.95)]">
                            {forecastMode === 'hourly' ? '+2H' : 'FRI'}
                          </span>
                          <span className="text-lg sm:text-xl font-cyber font-bold text-white leading-tight [text-shadow:_-4px_-4px_0_#000,_4px_-4px_0_#000,_-4px_4px_0_#000,_4px_4px_0_#000,_-4px_0_0_#000,_4px_0_0_#000,_0_-4px_0_#000,_0_4px_0_#000,_-2.5px_-2.5px_0_#000,_2.5px_-2.5px_0_#000,_-2.5px_2.5px_0_#000,_2.5px_2.5px_0_#000,_0_3px_8px_rgba(0,0,0,0.95)]">
                            {forecastMode === 'hourly' ? '70°' : '72°'}
                          </span>
                          <span className="text-[9.5px] sm:text-[11px] font-mono text-white font-bold leading-none [text-shadow:_-3px_-3px_0_#000,_3px_-3px_0_#000,_-3px_3px_0_#000,_3px_3px_0_#000,_-3px_0_0_#000,_3px_0_0_#000,_0_-3px_0_#000,_0_3px_0_#000,_-2px_-2px_0_#000,_2px_-2px_0_#000,_-2px_2px_0_#000,_2px_2px_0_#000,_0_2px_6px_rgba(0,0,0,0.95)]">
                            {forecastMode === 'hourly' ? '💧25%' : 'L:50°'}
                          </span>
                        </div>
                      )}

                      {/* 8. BOTTOM TRIAD POD 3 (~5 O'CLOCK: +3H / Day+3) (x=264, y=287, 76x76) */}
                      {!isAodMode && (
                        <div
                          className="absolute rounded-full flex flex-col items-center justify-center backdrop-blur-[1px]"
                          style={{
                            left: '58.67%',
                            top: '63.78%',
                            width: '16.89%',
                            height: '16.89%',
                            background: 'rgba(5, 8, 17, 0.08)',
                          }}
                        >
                          <span className="text-[9.5px] sm:text-[11px] font-mono text-white font-bold leading-none [text-shadow:_-3px_-3px_0_#000,_3px_-3px_0_#000,_-3px_3px_0_#000,_3px_3px_0_#000,_-3px_0_0_#000,_3px_0_0_#000,_0_-3px_0_#000,_0_3px_0_#000,_-2px_-2px_0_#000,_2px_-2px_0_#000,_-2px_2px_0_#000,_2px_2px_0_#000,_0_2px_6px_rgba(0,0,0,0.95)]">
                            {forecastMode === 'hourly' ? '+3H' : 'SAT'}
                          </span>
                          <span className="text-lg sm:text-xl font-cyber font-bold text-white leading-tight [text-shadow:_-4px_-4px_0_#000,_4px_-4px_0_#000,_-4px_4px_0_#000,_4px_4px_0_#000,_-4px_0_0_#000,_4px_0_0_#000,_0_-4px_0_#000,_0_4px_0_#000,_-2.5px_-2.5px_0_#000,_2.5px_-2.5px_0_#000,_-2.5px_2.5px_0_#000,_2.5px_2.5px_0_#000,_0_3px_8px_rgba(0,0,0,0.95)]">
                            {forecastMode === 'hourly' ? '68°' : '80°'}
                          </span>
                          <span className="text-[9.5px] sm:text-[11px] font-mono text-white font-bold leading-none [text-shadow:_-3px_-3px_0_#000,_3px_-3px_0_#000,_-3px_3px_0_#000,_3px_3px_0_#000,_-3px_0_0_#000,_3px_0_0_#000,_0_-3px_0_#000,_0_3px_0_#000,_-2px_-2px_0_#000,_2px_-2px_0_#000,_-2px_2px_0_#000,_2px_2px_0_#000,_0_2px_6px_rgba(0,0,0,0.95)]">
                            {forecastMode === 'hourly' ? '💧40%' : 'L:55°'}
                          </span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Bottom Complication Slot (Sunrise / Sunset in Legacy Digital Mode) */}
                  {clockStyle === 'digital' && (
                    <div className="relative z-10 pb-1 text-[9px] font-mono text-slate-400 flex items-center space-x-1.5">
                      <span>🌇 Sunset 6:48 PM</span>
                    </div>
                  )}

                  {/* ============================================================== */}
                  {/* TOP LAYER: 4 Concentric Bezel Arcs & Sensor Readouts           */}
                  {/* Placed at z-30 & z-40 so gauges are NEVER obscured by cards/hands */}
                  {/* ============================================================== */}
                  <svg
                    className="absolute inset-0 w-full h-full pointer-events-none z-30"
                    viewBox="0 0 450 450"
                  >
                    {/* Gauge Track Backgrounds (Dim) */}
                    <path
                      d={describeArc(225, 225, 215, 280, 344)}
                      fill="none"
                      stroke={isAodMode ? '#1e293b' : 'rgba(255, 255, 255, 0.15)'}
                      strokeWidth="8"
                      strokeLinecap="round"
                    />
                    <path
                      d={describeArc(225, 225, 215, 16, 80)}
                      fill="none"
                      stroke={isAodMode ? '#1e293b' : 'rgba(255, 255, 255, 0.15)'}
                      strokeWidth="8"
                      strokeLinecap="round"
                    />
                    <path
                      d={describeArc(225, 225, 215, 196, 260)}
                      fill="none"
                      stroke={isAodMode ? '#1e293b' : 'rgba(255, 255, 255, 0.15)'}
                      strokeWidth="8"
                      strokeLinecap="round"
                    />
                    <path
                      d={describeArc(225, 225, 215, 100, 164)}
                      fill="none"
                      stroke={isAodMode ? '#1e293b' : 'rgba(255, 255, 255, 0.15)'}
                      strokeWidth="8"
                      strokeLinecap="round"
                    />

                    {/* Active Filled Gauge Arcs (Hidden in AOD) */}
                    {!isAodMode && (
                      <>
                        {/* Battery Arc */}
                        <path
                          d={describeArc(225, 225, 215, 280, batteryEndAngle)}
                          fill="none"
                          stroke={getBatteryColor()}
                          strokeWidth="8"
                          strokeLinecap="round"
                        />
                        {/* Step Goal Arc */}
                        <path
                          d={describeArc(225, 225, 215, 16, stepsEndAngle)}
                          fill="none"
                          stroke="#38bdf8"
                          strokeWidth="8"
                          strokeLinecap="round"
                        />
                        {/* Heart Rate Arc */}
                        <path
                          d={describeArc(225, 225, 215, 196, hrEndAngle)}
                          fill="none"
                          stroke="#fb7185"
                          strokeWidth="8"
                          strokeLinecap="round"
                        />
                        {/* Rain / UV Arc */}
                        <path
                          d={describeArc(225, 225, 215, 100, rainEndAngle)}
                          fill="none"
                          stroke="#60a5fa"
                          strokeWidth="8"
                          strokeLinecap="round"
                        />
                      </>
                    )}
                  </svg>

                  {/* 12 O'Clock Crown Jewel (Notification Beacon) */}
                  <div className="absolute top-2 inset-x-0 pointer-events-none z-40 flex items-center justify-center">
                    {notifications > 0 && !isAodMode && (
                      <div className="relative group pointer-events-auto cursor-pointer" onClick={() => setNotifications(0)}>
                        <div className="w-3 h-3 rounded-full bg-cyan-400 shadow-glow-cyan animate-pulse" />
                        <div className="absolute -top-1 -left-1 w-5 h-5 rounded-full border border-cyan-300 animate-ping pointer-events-none" />
                      </div>
                    )}
                    {(notifications === 0 || isAodMode) && (
                      <div className="w-1.5 h-1.5 rounded-full bg-slate-700" />
                    )}
                  </div>

                  {/* Bezel Arc Text Readouts (Top Layer z-40) */}
                  <div className="absolute inset-0 pointer-events-none z-40 text-[10px] sm:text-[11px] font-mono select-none">
                    {/* Top-Left: Battery */}
                    <div className="absolute top-10 left-10 sm:top-12 sm:left-14 text-white text-[14px] sm:text-[15px] font-bold flex items-center space-x-1 [text-shadow:_-4px_-4px_0_#000,_4px_-4px_0_#000,_-4px_4px_0_#000,_4px_4px_0_#000,_-4px_0_0_#000,_4px_0_0_#000,_0_-4px_0_#000,_0_4px_0_#000,_-2.5px_-2.5px_0_#000,_2.5px_-2.5px_0_#000,_-2.5px_2.5px_0_#000,_2.5px_2.5px_0_#000,_0_3px_8px_rgba(0,0,0,0.95)]">
                      <span>{isCharging ? '⚡CHG' : '⚡'}</span>
                      <span>{battery}%</span>
                    </div>

                    {/* Top-Right: Steps */}
                    <div className="absolute top-10 right-10 sm:top-12 sm:right-14 text-white text-[14px] sm:text-[15px] font-bold flex items-center space-x-1 [text-shadow:_-4px_-4px_0_#000,_4px_-4px_0_#000,_-4px_4px_0_#000,_4px_4px_0_#000,_-4px_0_0_#000,_4px_0_0_#000,_0_-4px_0_#000,_0_4px_0_#000,_-2.5px_-2.5px_0_#000,_2.5px_-2.5px_0_#000,_-2.5px_2.5px_0_#000,_2.5px_2.5px_0_#000,_0_3px_8px_rgba(0,0,0,0.95)]">
                      {steps >= stepGoal && <span className="text-amber-300">★</span>}
                      <span>{steps.toLocaleString()}</span>
                      <span>👟</span>
                    </div>

                    {/* Bottom-Left: Heart Rate */}
                    <div className="absolute bottom-10 left-10 sm:bottom-12 sm:left-14 text-white text-[14px] sm:text-[15px] font-bold flex items-center space-x-1 [text-shadow:_-4px_-4px_0_#000,_4px_-4px_0_#000,_-4px_4px_0_#000,_4px_4px_0_#000,_-4px_0_0_#000,_4px_0_0_#000,_0_-4px_0_#000,_0_4px_0_#000,_-2.5px_-2.5px_0_#000,_2.5px_-2.5px_0_#000,_-2.5px_2.5px_0_#000,_2.5px_2.5px_0_#000,_0_3px_8px_rgba(0,0,0,0.95)]">
                      <span className="text-rose-500 animate-pulse">❤️</span>
                      <span>{heartRate}</span>
                      <span className="text-[9px] text-slate-400">bpm</span>
                    </div>

                    {/* Bottom-Right: Rain & UV */}
                    <div className="absolute bottom-10 right-10 sm:bottom-12 sm:right-14 text-white text-[14px] sm:text-[15px] font-bold flex items-center space-x-1 [text-shadow:_-4px_-4px_0_#000,_4px_-4px_0_#000,_-4px_4px_0_#000,_4px_4px_0_#000,_-4px_0_0_#000,_4px_0_0_#000,_0_-4px_0_#000,_0_4px_0_#000,_-2.5px_-2.5px_0_#000,_2.5px_-2.5px_0_#000,_-2.5px_2.5px_0_#000,_2.5px_2.5px_0_#000,_0_3px_8px_rgba(0,0,0,0.95)]">
                      <span>💧{rainChance}%</span>
                      <span className="text-slate-400">•</span>
                      <span>UV{uvIndex}</span>
                    </div>
                  </div>

                </div>

              </div>

              {/* Wear OS Crown Button on Hardware Frame (Click to shuffle art!) */}
              <button
                onClick={handleShuffleArtwork}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 w-3 h-10 rounded-r-md bg-slate-700 border border-slate-600 shadow-md cursor-pointer hover:bg-cyan-500 transition-colors"
                title="Press Crown to Shuffle Public Domain Art"
                aria-label="Press Crown to Shuffle Public Domain Art"
              />
            </div>

            {/* Active Public Domain Artwork Attribution Card */}
            {activeArtwork && (
              <div className="mt-5 w-full max-w-md p-3.5 rounded-2xl bg-obsidian-900/90 border border-cyan-500/30 flex items-center justify-between gap-3">
                <div className="flex items-center space-x-3 min-w-0">
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-cyan-400/40 flex-shrink-0">
                    <Image
                      src={activeArtwork.src}
                      alt={activeArtwork.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider flex items-center space-x-1.5">
                      <span>PUBLIC DOMAIN ART ({stateArtPool.findIndex((a) => a.id === activeArtwork.id) + 1}/{stateArtPool.length})</span>
                      <span>•</span>
                      <a
                        href={activeArtwork.wikimediaCommonsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-white inline-flex items-center space-x-0.5"
                      >
                        <span>Commons</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>
                    <div className="text-xs font-cyber font-bold text-white truncate">
                      {activeArtwork.title}
                    </div>
                    <div className="text-[11px] font-mono text-slate-400 truncate">
                      {activeArtwork.artist} ({activeArtwork.year})
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleShuffleArtwork}
                  className="px-3 py-2 rounded-xl bg-cyan-950/80 border border-cyan-400/40 text-cyan-300 hover:bg-cyan-400 hover:text-obsidian-950 font-mono text-xs font-bold transition-all flex items-center space-x-1.5 flex-shrink-0"
                  title="Randomly select another public domain artwork for this state"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>Shuffle</span>
                </button>
              </div>
            )}

          </div>

          {/* Right Column: Simulator Controls Dashboard */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="p-6 rounded-2xl bg-obsidian-900 border border-slate-800 space-y-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center space-x-2">
                  <Sliders className="w-5 h-5 text-cyan-400" />
                  <h3 className="font-cyber font-bold text-lg text-white">
                    TELEMETRY &amp; STATE CONTROLS
                  </h3>
                </div>
                <button
                  onClick={() => {
                    setBattery(84);
                    setIsCharging(false);
                    setSteps(8420);
                    setHeartRate(72);
                    setWeather('clear_night');
                    setRainChance(20);
                    setUvIndex(3);
                    setNotifications(2);
                    setIsAodMode(false);
                    setBlackBackground(false);
                    setShowPublicDomainArt(true);
                    setClockStyle('digital');
                  }}
                  className="p-1.5 rounded-lg bg-obsidian-950 border border-slate-800 text-slate-400 hover:text-cyan-400 text-xs flex items-center space-x-1"
                  title="Reset to defaults"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>

              {/* Weather Condition Select */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
                    Meteorological Atmosphere (Auto-Randomizes Art)
                  </label>
                  <button
                    onClick={() => setShowPublicDomainArt(!showPublicDomainArt)}
                    className={`text-[10px] font-mono px-2 py-0.5 rounded border transition-colors ${
                      showPublicDomainArt
                        ? 'bg-cyan-950/70 border-cyan-400 text-cyan-300'
                        : 'bg-obsidian-950 border-slate-800 text-slate-500'
                    }`}
                  >
                    {showPublicDomainArt ? '✦ Art Layer: ON' : 'Art Layer: OFF'}
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {(Object.keys(weatherConfigs) as WeatherState[]).map((wKey) => (
                    <button
                      key={wKey}
                      onClick={() => {
                        setWeather(wKey);
                        setActiveArtwork(getRandomArtworkForState(wKey));
                      }}
                      className={`p-2 rounded-lg text-left text-xs font-mono border transition-all ${
                        weather === wKey
                          ? 'bg-cyan-950/60 border-cyan-400 text-cyan-300 font-bold'
                          : 'bg-obsidian-950 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {weatherConfigs[wKey].label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Battery & Charging Slider */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400 flex items-center space-x-1.5">
                    <Battery className="w-4 h-4 text-emerald-400" />
                    <span>Battery Level: {battery}%</span>
                  </span>
                  <button
                    onClick={() => setIsCharging(!isCharging)}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold border transition-colors ${
                      isCharging
                        ? 'bg-emerald-950 border-emerald-400 text-emerald-300'
                        : 'bg-obsidian-950 border-slate-800 text-slate-500'
                    }`}
                  >
                    {isCharging ? '⚡ CHARGING (ON)' : 'UNPLUGGED'}
                  </button>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={battery}
                  onChange={(e) => setBattery(Number(e.target.value))}
                  className="w-full accent-cyan-400 bg-obsidian-950 h-2 rounded-lg cursor-pointer"
                />
              </div>

              {/* Steps & Heart Rate Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Steps */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                    <span className="flex items-center space-x-1">
                      <Footprints className="w-3.5 h-3.5 text-sky-400" />
                      <span>Steps</span>
                    </span>
                    <span className="text-white font-bold">{steps.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="15000"
                    step="100"
                    value={steps}
                    onChange={(e) => setSteps(Number(e.target.value))}
                    className="w-full accent-sky-400 bg-obsidian-950 h-2 rounded-lg cursor-pointer"
                  />
                  <div className="text-[10px] text-slate-500 flex justify-between font-mono">
                    <span>Goal: 10,000</span>
                    <span className={steps >= stepGoal ? 'text-amber-400 font-bold' : ''}>
                      {steps >= stepGoal ? '★ COMPLETED' : `${Math.round((steps / stepGoal) * 100)}%`}
                    </span>
                  </div>
                </div>

                {/* Heart Rate */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                    <span className="flex items-center space-x-1">
                      <Heart className="w-3.5 h-3.5 text-rose-400" />
                      <span>Heart Rate</span>
                    </span>
                    <span className="text-white font-bold">{heartRate} bpm</span>
                  </div>
                  <input
                    type="range"
                    min="40"
                    max="180"
                    value={heartRate}
                    onChange={(e) => setHeartRate(Number(e.target.value))}
                    className="w-full accent-rose-400 bg-obsidian-950 h-2 rounded-lg cursor-pointer"
                  />
                  <div className="text-[10px] text-slate-500 flex justify-between font-mono">
                    <span>Resting: 60</span>
                    <span>Max: 180</span>
                  </div>
                </div>
              </div>

              {/* Glass Theme & Display Features */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-800">
                {/* Glassmorphism Theme Selector */}
                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-400 block">
                    Glass Theme Preset
                  </label>
                  <div className="flex space-x-2">
                    {(['obsidian', 'frosted', 'crystal'] as GlassTheme[]).map((theme) => (
                      <button
                        key={theme}
                        onClick={() => setGlassTheme(theme)}
                        className={`flex-1 py-1.5 text-[11px] font-mono rounded border capitalize transition-colors ${
                          glassTheme === theme
                            ? 'bg-purple-950/80 border-purple-400 text-purple-300 font-bold'
                            : 'bg-obsidian-950 border-slate-800 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {theme}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Forecast Strip & Clock format */}
                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-400 block">
                    Forecast &amp; Clock Display
                  </label>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setForecastMode(forecastMode === 'hourly' ? 'daily' : 'hourly')}
                      className="flex-1 py-1.5 text-[11px] font-mono rounded border bg-obsidian-950 border-slate-800 text-slate-300 hover:border-slate-700"
                    >
                      {forecastMode === 'hourly' ? '3-Hour Mode' : '3-Day Mode'}
                    </button>
                    <button
                      onClick={() => setIs24Hour(!is24Hour)}
                      className="px-3 py-1.5 text-[11px] font-mono rounded border bg-obsidian-950 border-slate-800 text-slate-300 hover:border-slate-700"
                    >
                      {is24Hour ? '24H' : '12H'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Clock Architecture: Digital vs Analog (Full Artwork Mode) */}
              <div className="pt-2 border-t border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-mono text-slate-400 block">
                    Clock Face Architecture
                  </label>
                  <span className="text-[10px] font-mono text-cyan-400">
                    {clockStyle === 'analog' ? '✦ Analog Mode: Maximizes Public Domain Art' : '✦ Digital Mode: Telemetry Dense'}
                  </span>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setClockStyle('digital')}
                    className={`flex-1 py-2 text-xs font-mono rounded-lg border flex items-center justify-center space-x-1.5 transition-all ${
                      clockStyle === 'digital'
                        ? 'bg-cyan-950/80 border-cyan-400 text-cyan-300 font-bold shadow-glow-cyan'
                        : 'bg-obsidian-950 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Sliders className="w-3.5 h-3.5" />
                    <span>Digital Cyberpunk</span>
                  </button>
                  <button
                    onClick={() => setClockStyle('analog')}
                    className={`flex-1 py-2 text-xs font-mono rounded-lg border flex items-center justify-center space-x-1.5 transition-all ${
                      clockStyle === 'analog'
                        ? 'bg-cyan-950/80 border-cyan-400 text-cyan-300 font-bold shadow-glow-cyan'
                        : 'bg-obsidian-950 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>Analog (Full Art)</span>
                  </button>
                </div>
              </div>

              {/* Mode Toggles: AOD Mode & Notification Crown */}
              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800">
                <button
                  onClick={() => setIsAodMode(!isAodMode)}
                  className={`px-4 py-2 rounded-xl font-cyber text-xs tracking-wider uppercase font-bold border transition-all flex items-center space-x-2 ${
                    isAodMode
                      ? 'bg-slate-800 border-white text-white shadow-lg'
                      : 'bg-obsidian-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  <Eye className="w-4 h-4" />
                  <span>{isAodMode ? 'AOD Ambient: ACTIVE' : 'Toggle AOD Ambient'}</span>
                </button>

                <button
                  onClick={() => setBlackBackground(!blackBackground)}
                  className={`px-4 py-2 rounded-xl font-cyber text-xs tracking-wider uppercase font-bold border transition-all flex items-center space-x-2 ${
                    blackBackground
                      ? 'bg-cyan-950/80 border-cyan-400 text-cyan-300 shadow-glow-cyan'
                      : 'bg-obsidian-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                  title="WFF Long-Press Option: Disable background images and weather art for a pure black background"
                >
                  <EyeOff className="w-4 h-4" />
                  <span>{blackBackground ? '✦ Black BG (ON)' : 'Black BG: OFF'}</span>
                </button>

                <button
                  onClick={() => setNotifications(notifications > 0 ? 0 : 3)}
                  className={`px-3 py-2 rounded-xl font-mono text-xs border transition-colors flex items-center space-x-1.5 ${
                    notifications > 0
                      ? 'bg-cyan-950/60 border-cyan-400 text-cyan-300'
                      : 'bg-obsidian-950 border-slate-800 text-slate-500'
                  }`}
                >
                  <Bell className="w-3.5 h-3.5" />
                  <span>Crown Jewel: {notifications > 0 ? `${notifications} Unread` : 'Clear'}</span>
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
