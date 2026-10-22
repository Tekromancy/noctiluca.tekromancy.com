'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Compass, Eye, Shuffle, ExternalLink, Sparkles } from 'lucide-react';
import {
  PUBLIC_DOMAIN_ARTWORKS,
  PublicDomainArtwork,
  getArtworksForState,
  getRandomArtworkForState,
} from '@/data/publicDomainArt';

interface AtmosphereState {
  id: string;
  name: string;
  iconName: string;
  conditionCode: string;
  colorSpectrum: string;
  gradientPreview: string;
  horizonGlow: string;
  description: string;
  wffCondition: string;
  astronomicalRule: string;
}

const ATMOSPHERES: AtmosphereState[] = [
  {
    id: 'sunny',
    name: 'Sunny / Clear Day',
    iconName: '/icons/ic_sunny.png',
    conditionCode: 'WFF_CONDITION_CLEAR_DAY',
    colorSpectrum: 'Solar Azure & Radiant Amber',
    gradientPreview: 'from-[#0284c7] via-[#0369a1] to-[#050811]',
    horizonGlow: '#f59e0b',
    description: 'Solar sky blues with radiant amber horizon glow. Randomly displays 6 classical solar artworks (Hokusai Red Fuji, Trouvelot Corona, Monet Sunrise, Turner Temeraire, Flammarion, Munch Solen).',
    wffCondition: '[WEATHER.IS_DAY] == 1 && ([WEATHER.CONDITION] == 1 || [WEATHER.CONDITION] == 8)',
    astronomicalRule: 'Solar elevation > 6° above horizon',
  },
  {
    id: 'golden',
    name: 'Golden Hour / Dawn-Dusk',
    iconName: '/icons/ic_clear.png',
    conditionCode: 'WFF_CONDITION_GOLDEN_HOUR',
    colorSpectrum: 'Warm Amber-Rose Twilight',
    gradientPreview: 'from-[#831843] via-[#701a75] to-[#050811]',
    horizonGlow: '#fb7185',
    description: 'Warm amber-rose gradient between day and twilight. Randomly rotates through 6 public domain sunrise, sunset, and solar corona masterworks beneath the twilight bloom.',
    wffCondition: '[WEATHER.IS_DAY] == 1 && ([HOUR_0_23] <= 8 || [HOUR_0_23] >= 17)',
    astronomicalRule: 'Solar elevation between -6° and +6°',
  },
  {
    id: 'midday',
    name: 'Midday High-Noon',
    iconName: '/icons/ic_sunny.png',
    conditionCode: 'WFF_CONDITION_MIDDAY',
    colorSpectrum: 'Crisp Azure Noon Sky',
    gradientPreview: 'from-[#0369a1] via-[#075985] to-[#050811]',
    horizonGlow: '#38bdf8',
    description: 'Crisp high-noon azure sky with enhanced contrast borders for full sunlight legibility and rotating solar plates.',
    wffCondition: '[WEATHER.IS_DAY] == 1 && ([HOUR_0_23] >= 9 && [HOUR_0_23] < 17)',
    astronomicalRule: 'Peak solar azimuth window',
  },
  {
    id: 'clear_night',
    name: 'Clear Night (Sea Sparkle)',
    iconName: '/icons/ic_partly_cloudy_night.png',
    conditionCode: 'WFF_CONDITION_CLEAR_NIGHT',
    colorSpectrum: 'Nocturnal Indigo & Lunar Cyan',
    gradientPreview: 'from-[#1e1b4b] via-[#0f172a] to-[#050811]',
    horizonGlow: '#00f0ff',
    description: 'Deep nocturnal indigo with lunar cyan shimmer, 4 twinkling Noctiluca bioluminescent stars, and 6 randomly rotating public domain lunar masterworks (Yoshitoshi, Hevelius, Van Gogh, Galileo, Hiroshige, Nasmyth).',
    wffCondition: '[WEATHER.IS_DAY] == 0 && ([WEATHER.CONDITION] == 1 || [WEATHER.CONDITION] == 8)',
    astronomicalRule: 'Moon phase dynamically computed via lunar age',
  },
  {
    id: 'rain',
    name: 'Rain & Oceanic Drizzle',
    iconName: '/icons/ic_rain.png',
    conditionCode: 'WFF_CONDITION_RAIN',
    colorSpectrum: 'Hydro-Cyan & Oceanic Slate',
    gradientPreview: 'from-[#0e7490] via-[#155e75] to-[#050811]',
    horizonGlow: '#06b6d4',
    description: 'Hydro-cyan and oceanic slate tones paired with 5 randomly selected public domain rain masterworks by Hiroshige, Van Gogh, and Gustave Doré.',
    wffCondition: '[WEATHER.CONDITION] == 4 || [WEATHER.CONDITION] == 6 || [WEATHER.CONDITION] == 10 || [WEATHER.CONDITION] == 12',
    astronomicalRule: 'Precipitation probability radar > 40%',
  },
  {
    id: 'thunderstorm',
    name: 'Tempest Thunderstorm',
    iconName: '/icons/ic_thunderstorm.png',
    conditionCode: 'WFF_CONDITION_THUNDERSTORM',
    colorSpectrum: 'Electric Violet & Moody Charcoal',
    gradientPreview: 'from-[#581c87] via-[#3b0764] to-[#050811]',
    horizonGlow: '#c084fc',
    description: 'Electric violet and moody charcoal lighting infused with 5 randomly rotating public domain storm masterworks (Hokusai, Heade, Turner, Rembrandt, and Bierstadt).',
    wffCondition: '[WEATHER.CONDITION] == 9',
    astronomicalRule: 'Severe barometric gradient detected',
  },
  {
    id: 'snow',
    name: 'Snow & Glacial Ice',
    iconName: '/icons/ic_snow.png',
    conditionCode: 'WFF_CONDITION_SNOW',
    colorSpectrum: 'Frosted Glacial Crystalline Blue',
    gradientPreview: 'from-[#075985] via-[#0c4a6e] to-[#050811]',
    horizonGlow: '#7dd3fc',
    description: 'Frosted glacial crystalline blue paired with 5 randomly rotating public domain winter masterworks (Hiroshige, Bentley Snowflake, Bruegel, Friedrich, and Hokusai).',
    wffCondition: '[WEATHER.CONDITION] == 5 || [WEATHER.CONDITION] == 7 || [WEATHER.CONDITION] == 11',
    astronomicalRule: 'Sub-zero Celsius surface temperature',
  },
  {
    id: 'fog',
    name: 'Cloudy / Mist / Dense Fog',
    iconName: '/icons/ic_fog.png',
    conditionCode: 'WFF_CONDITION_FOG_MIST',
    colorSpectrum: 'Atmospheric Slate & Vapor Gray',
    gradientPreview: 'from-[#334155] via-[#1e293b] to-[#050811]',
    horizonGlow: '#94a3b8',
    description: 'Soft atmospheric slate-gray diffusion layered with 5 randomly selected public domain fog, cloud, and mist studies (Friedrich, Constable, Church, Turner, Bierstadt).',
    wffCondition: '[WEATHER.CONDITION] == 2 || [WEATHER.CONDITION] == 3 || [WEATHER.CONDITION] == 13 || [WEATHER.CONDITION] == 14',
    astronomicalRule: 'High relative humidity + low dew point spread',
  },
];

export default function AtmosphereEngine() {
  const [selectedAtmosphere, setSelectedAtmosphere] = useState<AtmosphereState>(ATMOSPHERES[3]);
  const [activeArtwork, setActiveArtwork] = useState<PublicDomainArtwork>(() =>
    getArtworksForState(ATMOSPHERES[3].id)[0]
  );

  // Randomly pick an artwork when the atmosphere state changes
  useEffect(() => {
    setActiveArtwork(getRandomArtworkForState(selectedAtmosphere.id));
  }, [selectedAtmosphere]);

  const stateArtPool = getArtworksForState(selectedAtmosphere.id);

  return (
    <section id="atmosphere" className="relative py-24 bg-obsidian-900 border-b border-cyan-500/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            <Compass className="w-3.5 h-3.5 text-cyan-400" />
            <span>FULL-BLEED WEATHER REACTIVITY + PUBLIC DOMAIN ART</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-cyber font-black tracking-tight text-white uppercase">
            8 METEOROLOGICAL <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 glow-text-cyan">ATMOSPHERES</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg">
            Under each meteorological and astronomical state, Noctiluca randomly selects from a curated vault of <strong>14 Public Domain Masterworks</strong> representing the Sun, Moon, Rain, Thunderstorms, Snow, and Fog.
          </p>
        </div>

        {/* Selected Atmosphere Showcase */}
        <div className="mb-12 p-8 rounded-3xl bg-obsidian-950 border border-cyan-500/30 relative overflow-hidden shadow-2xl">
          {/* Dynamic background gradient simulation */}
          <div
            className={`absolute inset-0 bg-gradient-to-br ${selectedAtmosphere.gradientPreview} opacity-45 transition-all duration-700`}
          />
          <div
            className="absolute bottom-0 right-0 w-80 h-80 rounded-full blur-[100px] opacity-25 pointer-events-none transition-colors duration-700"
            style={{ backgroundColor: selectedAtmosphere.horizonGlow }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Weather Icon, Titles & WFF Rules */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center space-x-4">
                <div className="relative w-16 h-16 rounded-2xl bg-obsidian-900 border border-slate-700 p-2.5 shadow-lg flex items-center justify-center">
                  <Image
                    src={selectedAtmosphere.iconName}
                    alt={selectedAtmosphere.name}
                    width={48}
                    height={48}
                    className="object-contain"
                  />
                </div>
                <div>
                  <div className="font-mono text-xs text-cyan-400 uppercase tracking-widest">
                    {selectedAtmosphere.conditionCode}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-cyber font-black text-white">
                    {selectedAtmosphere.name}
                  </h3>
                  <div className="text-xs font-mono text-slate-300">
                    Spectrum: <span className="text-white font-bold">{selectedAtmosphere.colorSpectrum}</span>
                  </div>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {selectedAtmosphere.description}
              </p>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-3 rounded-xl bg-obsidian-900/90 border border-slate-800">
                  <span className="text-slate-400 block text-[10px] uppercase">WFF DECLARATIVE EXPRESSION</span>
                  <code className="text-cyan-300 font-semibold break-all">{selectedAtmosphere.wffCondition}</code>
                </div>
                <div className="p-3 rounded-xl bg-obsidian-900/90 border border-slate-800">
                  <span className="text-slate-400 block text-[10px] uppercase">RANDOM ART SELECTION FORMULA</span>
                  <code className="text-purple-300 font-semibold">(([HOUR_0_23] * 7 + [DAY_OF_YEAR] * 13 + [MINUTE]) % {stateArtPool.length})</code>
                </div>
              </div>

              {/* Pool of artworks for this state */}
              <div className="pt-2 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>CURATED PUBLIC DOMAIN ART POOL FOR THIS STATE ({stateArtPool.length} VARIANTS):</span>
                  <button
                    onClick={() => setActiveArtwork((prev) => getRandomArtworkForState(selectedAtmosphere.id, prev?.id))}
                    className="text-cyan-400 hover:text-cyan-300 flex items-center space-x-1 font-bold"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                    <span>Randomize State Art</span>
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {stateArtPool.map((art) => {
                    const isCurrent = activeArtwork?.id === art.id;
                    return (
                      <button
                        key={art.id}
                        onClick={() => setActiveArtwork(art)}
                        className={`p-2 rounded-xl border text-left flex items-center space-x-2.5 transition-all ${
                          isCurrent
                            ? 'bg-cyan-950/70 border-cyan-400 text-white shadow-glow-cyan'
                            : 'bg-obsidian-900/80 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                        }`}
                      >
                        <div className="relative w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 border border-slate-700">
                          <Image src={art.src} alt={art.title} fill className="object-cover" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[11px] font-cyber font-bold truncate">{art.title}</div>
                          <div className="text-[10px] font-mono text-slate-400 truncate">{art.artist} ({art.year})</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Circular Public Domain Art + Atmospheric Blend Preview */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              {activeArtwork && (
                <div className="w-full max-w-sm rounded-2xl p-5 bg-obsidian-900/85 backdrop-blur-xl border border-cyan-500/30 shadow-xl space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-slate-800 pb-2.5">
                    <span className="text-cyan-400 flex items-center space-x-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>RANDOMLY SELECTED ARTWORK</span>
                    </span>
                    <span className="text-emerald-400 text-[10px]">PUBLIC DOMAIN</span>
                  </div>

                  {/* Circular Watch-Style Art Preview */}
                  <div className="relative w-52 h-52 mx-auto rounded-full overflow-hidden border-2 border-cyan-400/50 shadow-glow-cyan bg-obsidian-950">
                    <Image
                      key={activeArtwork.id}
                      src={activeArtwork.src}
                      alt={activeArtwork.title}
                      fill
                      className="object-cover transition-all duration-500 hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at 50% 50%, transparent 45%, rgba(5,8,17,0.85) 100%)`,
                      }}
                    />
                    <div className="absolute bottom-3 inset-x-0 text-center font-mono text-[10px] text-cyan-300 bg-obsidian-950/80 py-0.5">
                      @drawable/{activeArtwork.drawableName}
                    </div>
                  </div>

                  <div className="space-y-1 text-center">
                    <div className="font-cyber font-bold text-sm text-white">
                      {activeArtwork.title}
                    </div>
                    <div className="text-xs font-mono text-cyan-300">
                      {activeArtwork.artist} • {activeArtwork.year}
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed pt-1">
                      {activeArtwork.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <button
                      onClick={() => setActiveArtwork((prev) => getRandomArtworkForState(selectedAtmosphere.id, prev?.id))}
                      className="flex-1 py-2.5 rounded-xl font-cyber text-xs uppercase font-bold text-obsidian-950 bg-cyan-400 hover:bg-cyan-300 flex items-center justify-center space-x-1.5 transition-colors"
                    >
                      <Shuffle className="w-3.5 h-3.5" />
                      <span>Shuffle Art</span>
                    </button>
                    <a
                      href={activeArtwork.wikimediaCommonsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2.5 rounded-xl font-mono text-xs text-slate-300 hover:text-white bg-obsidian-950 border border-slate-700 flex items-center space-x-1"
                      title="View source on Wikimedia Commons"
                    >
                      <span>Source</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* 8-Card Atmosphere Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {ATMOSPHERES.map((atm) => {
            const isSelected = atm.id === selectedAtmosphere.id;
            return (
              <button
                key={atm.id}
                onClick={() => setSelectedAtmosphere(atm)}
                className={`p-4 rounded-2xl border text-left transition-all duration-300 group relative overflow-hidden ${
                  isSelected
                    ? 'bg-obsidian-950 border-cyan-400 shadow-glow-cyan scale-[1.02]'
                    : 'bg-obsidian-950/80 border-slate-800 hover:border-slate-700 hover:bg-obsidian-950'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="relative w-9 h-9 rounded-lg bg-obsidian-900 border border-slate-700/60 p-1 flex items-center justify-center">
                    <Image
                      src={atm.iconName}
                      alt={atm.name}
                      width={28}
                      height={28}
                      className="object-contain"
                    />
                  </div>
                  <div
                    className="w-3.5 h-3.5 rounded-full border border-white/20"
                    style={{ backgroundColor: atm.horizonGlow }}
                    title={`Horizon Glow: ${atm.horizonGlow}`}
                  />
                </div>

                <div className="text-xs font-cyber font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
                  {atm.name}
                </div>

                <div className="text-[10px] font-mono text-slate-400 mt-1 line-clamp-1">
                  {atm.colorSpectrum}
                </div>

                {isSelected && (
                  <div className="mt-2 text-[9px] font-mono text-cyan-400 flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                    <span>ACTIVE ATMOSPHERE</span>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Complete Public Domain Celestial & Weather Art Vault */}
        <div className="mt-16 pt-12 border-t border-slate-800/80">
          <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
            <div className="text-xs font-mono text-purple-400 uppercase tracking-widest">
              PUBLIC DOMAIN ARCHIVE // 48 CURATED MASTERWORKS
            </div>
            <h3 className="text-xl sm:text-2xl font-cyber font-bold text-white uppercase">
              Celestial &amp; Meteorological Art Vault
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              Embedded directly in both the Wear OS WFF v2 watch face (<code className="text-cyan-300">res/drawable/art_*.png</code>) and the interactive web simulator.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
            {PUBLIC_DOMAIN_ARTWORKS.map((art) => (
              <div
                key={art.id}
                onClick={() => setActiveArtwork(art)}
                className={`group cursor-pointer rounded-xl overflow-hidden bg-obsidian-950 border transition-all ${
                  activeArtwork?.id === art.id
                    ? 'border-cyan-400 ring-2 ring-cyan-400/40 scale-[1.03]'
                    : 'border-slate-800 hover:border-slate-600'
                }`}
              >
                <div className="aspect-square relative w-full overflow-hidden">
                  <Image
                    src={art.src}
                    alt={art.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-obsidian-950/85 border border-slate-700 text-[9px] font-mono uppercase text-cyan-300">
                    {art.category}
                  </div>
                </div>
                <div className="p-2">
                  <div className="text-[10px] font-cyber font-bold text-white truncate" title={art.title}>
                    {art.title}
                  </div>
                  <div className="text-[9px] font-mono text-slate-400 truncate">
                    {art.artist} ({art.year})
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
