"use client";

import { useMemo, useState } from "react";

type HeroStats = {
  initiation: number;
  frontline: number;
  save: number;
  lockdown: number;
  tempo: number;
  scaling: number;
  teamfight: number;
  push: number;
};

type Hero = {
  name: string;
  slug: string;
  metaScore: number;
  stats: HeroStats;
};

type Position = {
  id: number;
  name: string;
  icon: string;
};

const imageUrl = (slug: string) =>
  `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/${slug}.png`;

const defaultStats: HeroStats = {
  initiation: 4,
  frontline: 4,
  save: 2,
  lockdown: 4,
  tempo: 4,
  scaling: 4,
  teamfight: 4,
  push: 3,
};

function hero(
  name: string,
  slug: string,
  metaScore = 6,
  stats: Partial<HeroStats> = {}
): Hero {
  return {
    name,
    slug,
    metaScore,
    stats: {
      ...defaultStats,
      ...stats,
    },
  };
}

const positions: Position[] = [
  { id: 1, name: "Керри", icon: "/roles/carry.png" },
  { id: 2, name: "Мидер", icon: "/roles/mid.png" },
  { id: 3, name: "Оффлейн", icon: "/roles/offlane.png" },
  { id: 4, name: "Саппорт 4", icon: "/roles/support4.png" },
  { id: 5, name: "Саппорт 5", icon: "/roles/support5.png" },
];

const heroes: Hero[] = [
  hero("Abaddon", "abaddon", 7, { save: 8, frontline: 7 }),
  hero("Alchemist", "alchemist", 6, { scaling: 8, tempo: 6 }),
  hero("Ancient Apparition", "ancient_apparition", 6, { teamfight: 7 }),
  hero("Anti-Mage", "antimage", 6, { scaling: 9, push: 7 }),
  hero("Arc Warden", "arc_warden", 6, { scaling: 9, push: 8 }),
  hero("Axe", "axe", 8, { initiation: 9, frontline: 8, lockdown: 7 }),
  hero("Bane", "bane", 6, { lockdown: 8, save: 4 }),
  hero("Batrider", "batrider", 7, { initiation: 9, lockdown: 8, tempo: 7 }),
  hero("Beastmaster", "beastmaster", 7, { initiation: 7, push: 8, tempo: 8 }),
  hero("Bloodseeker", "bloodseeker", 6, { tempo: 7, scaling: 6 }),
  hero("Bounty Hunter", "bounty_hunter", 6, { tempo: 8 }),
  hero("Brewmaster", "brewmaster", 7, { initiation: 7, frontline: 7, teamfight: 8 }),
  hero("Bristleback", "bristleback", 6, { frontline: 9, tempo: 7 }),
  hero("Broodmother", "broodmother", 6, { push: 9, tempo: 8 }),
  hero("Centaur Warrunner", "centaur", 7, { initiation: 8, frontline: 9 }),
  hero("Chaos Knight", "chaos_knight", 6, { scaling: 8, frontline: 6 }),
  hero("Chen", "chen", 6, { push: 9, save: 6, tempo: 8 }),
  hero("Clinkz", "clinkz", 6, { scaling: 7, push: 6 }),
  hero("Clockwerk", "rattletrap", 7, { initiation: 8, lockdown: 7, tempo: 7 }),
  hero("Crystal Maiden", "crystal_maiden", 7, { lockdown: 6, teamfight: 7 }),
  hero("Dark Seer", "dark_seer", 7, { teamfight: 9, frontline: 6 }),
  hero("Dark Willow", "dark_willow", 7, { lockdown: 7, teamfight: 7 }),
  hero("Dawnbreaker", "dawnbreaker", 7, { frontline: 7, save: 6, tempo: 7 }),
  hero("Dazzle", "dazzle", 6, { save: 9 }),
  hero("Death Prophet", "death_prophet", 7, { push: 8, teamfight: 7, tempo: 7 }),
  hero("Disruptor", "disruptor", 8, { lockdown: 8, teamfight: 9 }),
  hero("Doom", "doom_bringer", 8, { initiation: 7, frontline: 8, lockdown: 9 }),
  hero("Dragon Knight", "dragon_knight", 7, { frontline: 8, push: 7, lockdown: 6 }),
  hero("Drow Ranger", "drow_ranger", 7, { scaling: 8, push: 6 }),
  hero("Earth Spirit", "earth_spirit", 7, { initiation: 8, lockdown: 7, tempo: 8 }),
  hero("Earthshaker", "earthshaker", 7, { initiation: 8, teamfight: 9, lockdown: 7 }),
  hero("Elder Titan", "elder_titan", 6, { teamfight: 8, frontline: 6 }),
  hero("Ember Spirit", "ember_spirit", 7, { tempo: 8, scaling: 7 }),
  hero("Enchantress", "enchantress", 6, { tempo: 7, push: 5 }),
  hero("Enigma", "enigma", 7, { teamfight: 10, push: 7 }),
  hero("Faceless Void", "faceless_void", 7, { initiation: 7, teamfight: 9, scaling: 9 }),
  hero("Grimstroke", "grimstroke", 6, { teamfight: 7, lockdown: 6 }),
  hero("Gyrocopter", "gyrocopter", 6, { teamfight: 7, scaling: 7 }),
  hero("Hoodwink", "hoodwink", 7, { lockdown: 7, tempo: 7 }),
  hero("Huskar", "huskar", 6, { tempo: 9, frontline: 6 }),
  hero("Invoker", "invoker", 7, { teamfight: 8, scaling: 8, lockdown: 7 }),
  hero("Io", "wisp", 6, { save: 8, tempo: 6 }),
  hero("Jakiro", "jakiro", 6, { push: 7, teamfight: 7 }),
  hero("Juggernaut", "juggernaut", 7, { scaling: 7, push: 6 }),
  hero("Keeper of the Light", "keeper_of_the_light", 7, { save: 5, teamfight: 7 }),
  hero("Kez", "kez", 7, { tempo: 8, scaling: 7 }),
  hero("Kunkka", "kunkka", 7, { teamfight: 8, frontline: 7, lockdown: 6 }),
  hero("Legion Commander", "legion_commander", 7, { initiation: 8, lockdown: 8, tempo: 7 }),
  hero("Leshrac", "leshrac", 7, { push: 8, teamfight: 8, tempo: 8 }),
  hero("Lich", "lich", 7, { save: 5, teamfight: 8 }),
  hero("Lifestealer", "life_stealer", 7, { scaling: 8, frontline: 6 }),
  hero("Lina", "lina", 7, { tempo: 7, scaling: 7 }),
  hero("Lion", "lion", 7, { lockdown: 9 }),
  hero("Lone Druid", "lone_druid", 7, { push: 9, scaling: 8 }),
  hero("Luna", "luna", 7, { push: 8, teamfight: 7, scaling: 8 }),
  hero("Lycan", "lycan", 6, { push: 9, tempo: 8 }),
  hero("Magnus", "magnataur", 7, { initiation: 9, teamfight: 9 }),
  hero("Marci", "marci", 7, { initiation: 7, tempo: 8 }),
  hero("Mars", "mars", 8, { initiation: 8, frontline: 8, teamfight: 8 }),
  hero("Medusa", "medusa", 7, { scaling: 10, teamfight: 7 }),
  hero("Meepo", "meepo", 6, { tempo: 9, push: 8, scaling: 7 }),
  hero("Mirana", "mirana", 6, { lockdown: 6, tempo: 6 }),
  hero("Monkey King", "monkey_king", 7, { teamfight: 8, tempo: 7 }),
  hero("Morphling", "morphling", 7, { scaling: 9 }),
  hero("Muerta", "muerta", 6, { scaling: 8, teamfight: 6 }),
  hero("Naga Siren", "naga_siren", 6, { scaling: 8, push: 9 }),
  hero("Nature's Prophet", "furion", 7, { push: 10, tempo: 8 }),
  hero("Necrophos", "necrolyte", 6, { frontline: 6, teamfight: 7 }),
  hero("Night Stalker", "night_stalker", 7, { initiation: 8, frontline: 7, tempo: 8 }),
  hero("Nyx Assassin", "nyx_assassin", 7, { initiation: 8, lockdown: 8, tempo: 7 }),
  hero("Ogre Magi", "ogre_magi", 6, { frontline: 7, lockdown: 6 }),
  hero("Omniknight", "omniknight", 6, { save: 9, frontline: 7 }),
  hero("Oracle", "oracle", 8, { save: 10 }),
  hero("Outworld Destroyer", "obsidian_destroyer", 6, { scaling: 8, lockdown: 6 }),
  hero("Pangolier", "pangolier", 8, { initiation: 8, teamfight: 8, tempo: 7 }),
  hero("Phantom Assassin", "phantom_assassin", 6, { scaling: 8 }),
  hero("Phantom Lancer", "phantom_lancer", 6, { scaling: 9, push: 7 }),
  hero("Phoenix", "phoenix", 7, { teamfight: 9, save: 5 }),
  hero("Primal Beast", "primal_beast", 7, { initiation: 8, frontline: 8, tempo: 8 }),
  hero("Puck", "puck", 8, { initiation: 7, lockdown: 7, teamfight: 8 }),
  hero("Pudge", "pudge", 7, { initiation: 7, frontline: 8, lockdown: 7 }),
  hero("Pugna", "pugna", 6, { push: 8, save: 5, tempo: 7 }),
  hero("Queen of Pain", "queenofpain", 7, { tempo: 8, scaling: 6 }),
  hero("Razor", "razor", 6, { tempo: 7, frontline: 6 }),
  hero("Riki", "riki", 6, { tempo: 7, scaling: 6 }),
  hero("Ringmaster", "ringmaster", 7, { save: 7, lockdown: 7, teamfight: 7 }),
  hero("Rubick", "rubick", 7, { lockdown: 6, teamfight: 7 }),
  hero("Sand King", "sand_king", 8, { initiation: 8, teamfight: 9, tempo: 7 }),
  hero("Shadow Demon", "shadow_demon", 7, { save: 8, lockdown: 6 }),
  hero("Shadow Fiend", "nevermore", 7, { scaling: 8, teamfight: 7 }),
  hero("Shadow Shaman", "shadow_shaman", 7, { lockdown: 8, push: 8 }),
  hero("Silencer", "silencer", 6, { teamfight: 8 }),
  hero("Skywrath Mage", "skywrath_mage", 6, { lockdown: 6, tempo: 8 }),
  hero("Slardar", "slardar", 7, { initiation: 8, frontline: 7, lockdown: 7 }),
  hero("Slark", "slark", 7, { scaling: 8, tempo: 7 }),
  hero("Snapfire", "snapfire", 7, { teamfight: 8, lockdown: 5 }),
  hero("Sniper", "sniper", 6, { scaling: 8, push: 6 }),
  hero("Spectre", "spectre", 6, { scaling: 10 }),
  hero("Spirit Breaker", "spirit_breaker", 8, { initiation: 9, frontline: 7, tempo: 9 }),
  hero("Storm Spirit", "storm_spirit", 7, { tempo: 8, scaling: 7 }),
  hero("Sven", "sven", 6, { scaling: 8, teamfight: 6 }),
  hero("Techies", "techies", 6, { lockdown: 6, teamfight: 7 }),
  hero("Templar Assassin", "templar_assassin", 7, { tempo: 8, scaling: 7 }),
  hero("Terrorblade", "terrorblade", 6, { scaling: 9, push: 8 }),
  hero("Tidehunter", "tidehunter", 8, { initiation: 8, frontline: 9, teamfight: 9 }),
  hero("Timbersaw", "shredder", 7, { frontline: 8, tempo: 8 }),
  hero("Tinker", "tinker", 6, { scaling: 8, push: 6 }),
  hero("Tiny", "tiny", 7, { initiation: 8, frontline: 7, push: 7 }),
  hero("Treant Protector", "treant", 7, { save: 7, teamfight: 8 }),
  hero("Troll Warlord", "troll_warlord", 6, { scaling: 8 }),
  hero("Tusk", "tusk", 7, { initiation: 8, save: 5, tempo: 8 }),
  hero("Underlord", "abyssal_underlord", 8, { frontline: 9, teamfight: 7, push: 7 }),
  hero("Undying", "undying", 7, { frontline: 7, teamfight: 8, tempo: 8 }),
  hero("Ursa", "ursa", 7, { tempo: 8, scaling: 7 }),
  hero("Vengeful Spirit", "vengefulspirit", 7, { save: 7, lockdown: 6 }),
  hero("Venomancer", "venomancer", 6, { tempo: 7, teamfight: 6 }),
  hero("Viper", "viper", 7, { tempo: 8, frontline: 5 }),
  hero("Visage", "visage", 6, { push: 8, tempo: 7 }),
  hero("Void Spirit", "void_spirit", 7, { tempo: 8, scaling: 6 }),
  hero("Warlock", "warlock", 7, { teamfight: 9, save: 5 }),
  hero("Weaver", "weaver", 6, { scaling: 7, tempo: 7 }),
  hero("Windranger", "windrunner", 7, { lockdown: 6, tempo: 7 }),
  hero("Winter Wyvern", "winter_wyvern", 7, { save: 8, teamfight: 8 }),
  hero("Witch Doctor", "witch_doctor", 7, { lockdown: 6, teamfight: 8 }),
  hero("Wraith King", "skeleton_king", 7, { frontline: 8, scaling: 8 }),
  hero("Zeus", "zuus", 7, { teamfight: 8, scaling: 7 }),
];

function getHero(heroName: string) {
  return heroes.find((item) => item.name === heroName);
}

function getRandomHero(usedHeroes: string[]) {
  const availableHeroes = heroes.filter((hero) => !usedHeroes.includes(hero.name));
  return availableHeroes[Math.floor(Math.random() * availableHeroes.length)];
}

function generateReadyDraft() {
  const usedHeroes: string[] = [];

  return positions.reduce((draft, position) => {
    const selectedHero = getRandomHero(usedHeroes);

    usedHeroes.push(selectedHero.name);

    return {
      ...draft,
      [position.id]: selectedHero.name,
    };
  }, {} as Record<number, string>);
}

function getAverageDraftStats(selectedHeroes: string[]): HeroStats {
  const pickedHeroes = selectedHeroes
    .map((heroName) => getHero(heroName))
    .filter(Boolean) as Hero[];

  if (pickedHeroes.length === 0) return defaultStats;

  const total = pickedHeroes.reduce(
    (sum, currentHero) => ({
      initiation: sum.initiation + currentHero.stats.initiation,
      frontline: sum.frontline + currentHero.stats.frontline,
      save: sum.save + currentHero.stats.save,
      lockdown: sum.lockdown + currentHero.stats.lockdown,
      tempo: sum.tempo + currentHero.stats.tempo,
      scaling: sum.scaling + currentHero.stats.scaling,
      teamfight: sum.teamfight + currentHero.stats.teamfight,
      push: sum.push + currentHero.stats.push,
    }),
    {
      initiation: 0,
      frontline: 0,
      save: 0,
      lockdown: 0,
      tempo: 0,
      scaling: 0,
      teamfight: 0,
      push: 0,
    }
  );

  return {
    initiation: total.initiation / pickedHeroes.length,
    frontline: total.frontline / pickedHeroes.length,
    save: total.save / pickedHeroes.length,
    lockdown: total.lockdown / pickedHeroes.length,
    tempo: total.tempo / pickedHeroes.length,
    scaling: total.scaling / pickedHeroes.length,
    teamfight: total.teamfight / pickedHeroes.length,
    push: total.push / pickedHeroes.length,
  };
}

function calculateWinChance(yourHeroes: string[], enemyHeroes: string[]) {
  if (yourHeroes.length === 0 || enemyHeroes.length === 0) return 0;

  const yourStats = getAverageDraftStats(yourHeroes);
  const enemyStats = getAverageDraftStats(enemyHeroes);

  let score = 50;

  score += (yourStats.tempo - enemyStats.tempo) * 1.6;
  score += (yourStats.teamfight - enemyStats.teamfight) * 1.6;
  score += (yourStats.scaling - enemyStats.scaling) * 1.4;
  score += (yourStats.lockdown - enemyStats.lockdown) * 1.3;
  score += (yourStats.save - enemyStats.save) * 1.2;
  score += (yourStats.frontline - enemyStats.frontline) * 1.1;
  score += (yourStats.push - enemyStats.push) * 0.9;

  const yourMeta =
    yourHeroes
      .map((heroName) => getHero(heroName)?.metaScore || 0)
      .reduce((sum, value) => sum + value, 0) / yourHeroes.length;

  const enemyMeta =
    enemyHeroes
      .map((heroName) => getHero(heroName)?.metaScore || 0)
      .reduce((sum, value) => sum + value, 0) / enemyHeroes.length;

  score += (yourMeta - enemyMeta) * 1.4;

  return Math.max(5, Math.min(Math.round(score), 95));
}

function getStageAnalysis(yourStats: HeroStats, enemyStats: HeroStats) {
  return {
    early:
      yourStats.tempo >= enemyStats.tempo
        ? "В ранней игре твой драфт выглядит достаточно активным. Можно бороться за линии, руны и ранний контроль карты."
        : "В ранней игре у врага больше темпа. Важно не отдавать лишние смерти на линиях и не терять карту слишком рано.",
    mid:
      yourStats.teamfight + yourStats.lockdown >=
      enemyStats.teamfight + enemyStats.lockdown
        ? "В средней стадии можно принимать драки. У тебя хватает контроля или массового урона, чтобы навязывать сражения."
        : "В средней стадии лучше выбирать драки аккуратно. У врага может быть сильнее инициация, контроль или тимфайт.",
    late:
      yourStats.scaling >= enemyStats.scaling
        ? "В поздней игре у твоего драфта есть хороший скейлинг. Можно играть на тайминги кор-героев и байбеки."
        : "В поздней игре враг может становиться сильнее. Желательно реализовать преимущество до очень глубокого лейта.",
  };
}

function getImportantNotes(yourStats: HeroStats, enemyStats: HeroStats) {
  const notes: string[] = [];

  if (yourStats.initiation < 5) {
    notes.push("Не хватает надежной инициации. Будет сложно начинать драки первыми.");
  }

  if (yourStats.save < 4) {
    notes.push("Мало сейва. Ошибка позиции одного ключевого героя может быстро проиграть драку.");
  }

  if (yourStats.lockdown < enemyStats.scaling) {
    notes.push("Контроля может не хватить против сильных лейт-героев врага.");
  }

  if (yourStats.push < 5) {
    notes.push("Слабое давление по вышкам. Даже выигранные драки может быть сложно конвертировать в объекты.");
  }

  if (yourStats.frontline < 5) {
    notes.push("Мало фронтлайна. Саппортам и корам может быть трудно стоять в драке.");
  }

  if (notes.length === 0) {
    notes.push("Драфт выглядит сбалансированно: есть темп, драки и понятный план на игру.");
  }

  return notes;
}

function HeroSearchSelect({
  value,
  onChange,
  placeholder = "Выбери героя",
}: {
  value: string;
  onChange: (heroName: string) => void;
  placeholder?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");

  const selectedHero = value ? getHero(value) : null;

  const filteredHeroes = heroes.filter((currentHero) =>
    currentHero.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-black border border-zinc-700 rounded-2xl p-3 flex items-center gap-3 text-left hover:border-zinc-500"
      >
        {selectedHero ? (
          <>
            <img
              src={imageUrl(selectedHero.slug)}
              alt={selectedHero.name}
              className="w-12 h-8 object-cover rounded-lg"
            />

            <span className="font-semibold">{selectedHero.name}</span>
          </>
        ) : (
          <span className="text-zinc-500">{placeholder}</span>
        )}
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-2 w-full bg-zinc-950 border border-zinc-700 rounded-2xl p-3 shadow-2xl">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Поиск героя..."
            className="w-full bg-black border border-zinc-700 rounded-xl p-3 mb-3 outline-none"
          />

          <div className="max-h-72 overflow-y-auto space-y-2">
            {filteredHeroes.map((currentHero) => (
              <button
                key={currentHero.name}
                type="button"
                onClick={() => {
                  onChange(currentHero.name);
                  setSearch("");
                  setIsOpen(false);
                }}
                className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-zinc-800 text-left"
              >
                <img
                  src={imageUrl(currentHero.slug)}
                  alt={currentHero.name}
                  className="w-14 h-9 object-cover rounded-lg"
                />

                <span className="font-medium">{currentHero.name}</span>
              </button>
            ))}

            {filteredHeroes.length === 0 && (
              <div className="text-zinc-500 p-3 text-center">Герой не найден</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function DraftPanel({
  title,
  draft,
  setDraft,
  showReadyDraftButton = false,
}: {
  title: string;
  draft: Record<number, string>;
  setDraft: (draft: Record<number, string>) => void;
  showReadyDraftButton?: boolean;
}) {
  return (
    <div className="bg-zinc-900 rounded-3xl p-8 space-y-6 border border-zinc-800">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-3xl font-bold">{title}</h2>

        {showReadyDraftButton && (
          <button
            onClick={() => setDraft(generateReadyDraft())}
            className="bg-red-600 hover:bg-red-500 px-5 py-3 rounded-2xl font-semibold"
          >
            Готовый драфт
          </button>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {positions.map((position) => {
          const selectedHero = draft[position.id];

          return (
            <div key={position.id} className="space-y-3">
              <div className="flex items-center gap-3">
                <img src={position.icon} alt={position.name} className="w-6 h-6" />

                <span className="font-semibold text-zinc-300">{position.name}</span>
              </div>

              <HeroSearchSelect
                value={selectedHero || ""}
                onChange={(heroName) =>
                  setDraft({
                    ...draft,
                    [position.id]: heroName,
                  })
                }
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Home() {
  const [yourDraft, setYourDraft] = useState<Record<number, string>>({});
  const [enemyDraft, setEnemyDraft] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const yourHeroes = Object.values(yourDraft).filter(Boolean);
  const enemyHeroes = Object.values(enemyDraft).filter(Boolean);

  const yourStats = useMemo(() => getAverageDraftStats(yourHeroes), [yourHeroes]);
  const enemyStats = useMemo(() => getAverageDraftStats(enemyHeroes), [enemyHeroes]);

  const winChance = useMemo(
    () => calculateWinChance(yourHeroes, enemyHeroes),
    [yourHeroes, enemyHeroes]
  );

  const stageAnalysis = useMemo(
    () => getStageAnalysis(yourStats, enemyStats),
    [yourStats, enemyStats]
  );

  const notes = useMemo(
    () => getImportantNotes(yourStats, enemyStats),
    [yourStats, enemyStats]
  );

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-4">
          <h1 className="text-6xl font-bold">Dota Draft Counter</h1>

          <p className="text-zinc-400 text-xl">
            Введи драфт врага и свой контрдрафт, чтобы получить базовый анализ
          </p>
        </div>

        <div className="grid xl:grid-cols-2 gap-8">
          <DraftPanel
            title="Драфт врага"
            draft={enemyDraft}
            setDraft={setEnemyDraft}
            showReadyDraftButton
          />

          <DraftPanel
            title="Твой контрдрафт"
            draft={yourDraft}
            setDraft={setYourDraft}
          />
        </div>

        <button
          onClick={() => setSubmitted(true)}
          className="w-full bg-emerald-600 hover:bg-emerald-500 p-5 rounded-3xl font-bold text-2xl"
        >
          Анализировать драфт
        </button>

        {submitted && (
          <div className="bg-zinc-900 rounded-3xl p-8 border border-zinc-800 space-y-8">
            <div>
              <h2 className="text-5xl font-bold">Шанс победы: {winChance}%</h2>

              <p className="text-zinc-400 mt-3">
                Это не точный прогноз матча, а оценка структуры драфта: темп,
                контроль, сейв, скейлинг, тимфайт и давление по карте.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-black rounded-2xl p-6">
                <p className="text-zinc-400">Ранняя игра</p>
                <p className="text-lg mt-2">{stageAnalysis.early}</p>
              </div>

              <div className="bg-black rounded-2xl p-6">
                <p className="text-zinc-400">Средняя игра</p>
                <p className="text-lg mt-2">{stageAnalysis.mid}</p>
              </div>

              <div className="bg-black rounded-2xl p-6">
                <p className="text-zinc-400">Поздняя игра</p>
                <p className="text-lg mt-2">{stageAnalysis.late}</p>
              </div>
            </div>

            <div className="bg-black rounded-2xl p-6">
              <h3 className="text-2xl font-bold mb-4">Важные моменты</h3>

              <ul className="space-y-3 text-zinc-300">
                {notes.map((note) => (
                  <li key={note}>• {note}</li>
                ))}
              </ul>
            </div>

            <div className="grid md:grid-cols-4 gap-4">
              <div className="bg-black rounded-2xl p-4">
                <p className="text-zinc-400">Инициация</p>
                <p className="text-2xl font-bold">{yourStats.initiation.toFixed(1)}</p>
              </div>

              <div className="bg-black rounded-2xl p-4">
                <p className="text-zinc-400">Фронтлайн</p>
                <p className="text-2xl font-bold">{yourStats.frontline.toFixed(1)}</p>
              </div>

              <div className="bg-black rounded-2xl p-4">
                <p className="text-zinc-400">Сейв</p>
                <p className="text-2xl font-bold">{yourStats.save.toFixed(1)}</p>
              </div>

              <div className="bg-black rounded-2xl p-4">
                <p className="text-zinc-400">Контроль</p>
                <p className="text-2xl font-bold">{yourStats.lockdown.toFixed(1)}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}