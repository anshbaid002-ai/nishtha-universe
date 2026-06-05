"use client";

import { useState } from "react";
import Timeline from "./Timeline";
import SecretVault from "./SecretVault";
import Soundtrack from "./Soundtrack";
import { motion } from "framer-motion";
import MemoryVault from "./MemoryVault";
import FunZone from "./FunZone";
import GTZone from "./GTZone";
import RiddleHunt from "./RiddleHunt";
import Lore from "./Lore";
import FamilyWall from "./FamilyWall";
import FutureMemories from "./FutureMemories";
import Achievements from "./Achievements";

export default function Dashboard() {
  const [active, setActive] = useState("home");
  const [secretClicks, setSecretClicks] = useState(0);

  const handleSecret = () => {
    const newCount = secretClicks + 1;
    setSecretClicks(newCount);

    if (newCount === 5) {
      alert("❤️ Secret Unlocked ❤️\n\nBest Sister Detected.");
    }
  };

  if (active === "memory") {
    return (
      <PageWrapper title="📸 Memory Vault" onBack={() => setActive("home")}>
        <MemoryVault />
      </PageWrapper>
    );
  }

  if (active === "fun") {
    return (
      <PageWrapper title="🎮 Fun Zone" onBack={() => setActive("home")}>
        <FunZone />
      </PageWrapper>
    );
  }

  if (active === "gt") {
    return (
      <PageWrapper title="🏏 GT Headquarters" onBack={() => setActive("home")}>
        <GTZone />
      </PageWrapper>
    );
  }

  if (active === "riddle") {
    return (
      <PageWrapper title="🧩 Riddle Hunt" onBack={() => setActive("home")}>
        <RiddleHunt />
      </PageWrapper>
    );
  }

  if (active === "lore") {
    return (
      <PageWrapper title="🎬 Nishtha Lore" onBack={() => setActive("home")}>
        <Lore />
      </PageWrapper>
    );
  }

  if (active === "family") {
    return (
      <PageWrapper title="👨‍👩‍👧‍👦 Family Wall" onBack={() => setActive("home")}>
        <FamilyWall />
      </PageWrapper>
    );
  }

  if (active === "future") {
    return (
      <PageWrapper title="🌟 Future Memories" onBack={() => setActive("home")}>
        <FutureMemories />
      </PageWrapper>
    );
  }

  if (active === "achievements") {
    return (
      <PageWrapper title="🏆 Achievements" onBack={() => setActive("home")}>
        <Achievements />
      </PageWrapper>
    );
  }

if (active === "timeline") {
  return (
    <PageWrapper title="📅 Timeline" onBack={() => setActive("home")}>
      <Timeline />
    </PageWrapper>
  );
}

if (active === "soundtrack") {
  return (
    <PageWrapper title="🎵 Soundtrack" onBack={() => setActive("home")}>
      <Soundtrack />
    </PageWrapper>
  );
}

if (active === "vault") {
  return (
    <PageWrapper title="🎁 Secret Vault" onBack={() => setActive("home")}>
      <SecretVault />
    </PageWrapper>
  );
}

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 p-8">
<div className="fixed top-20 left-10 text-5xl opacity-20">✨</div>
<div className="fixed top-40 right-20 text-4xl opacity-20">❤️</div>
<div className="fixed bottom-20 left-20 text-4xl opacity-20">⭐</div>
<div className="fixed bottom-32 right-10 text-5xl opacity-20">🎂</div>
      <h1
  onClick={handleSecret}
  className="text-6xl font-extrabold text-center mb-4 cursor-pointer"
>
        Nishtha Universe ✨
      </h1>

      <p className="text-center text-gray-700 text-lg mb-10">

        Memories • Family • GT • Chaos • Love
      </p>
<div className="max-w-4xl mx-auto bg-white/70 backdrop-blur rounded-3xl shadow-xl p-8 mb-10 text-center">

  <div className="text-6xl mb-4">
    🎉
  </div>

  <h2 className="text-4xl font-bold mb-4">
    Happy Birthday Nishtha ❤️
  </h2>

  <p className="leading-8 text-lg">
    A small universe built from memories, family,
    Gujarat Titans discussions, laughter, adventures,
    random chaos and all the moments that make you special.
  </p>

</div>
      <div className="grid md:grid-cols-3 gap-6">

        <Card
  title="💌 Letter From Bhai"
  onClick={() =>
    alert(
      "Happy Birthday Nishtha ❤️\n\nWatching you grow into the person you are today has been one of the best parts of life.\n\nFrom Jawai Bandh adventures to birthday memories and countless laughs, every memory is special.\n\nWe are proud of you, grateful for you and lucky to have you.\n\nLove,\nYour Brother ❤️"
    )
  }
/>

<Card
  title="💖 Why You're Special"
  onClick={() =>
    alert(
      "Because you bring laughter, kindness, energy and memories wherever you go ❤️"
    )
  }
/>

        <Card
          title="📸 Memory Vault"
          onClick={() => setActive("memory")}
        />

        <Card
          title="🎮 Fun Zone"
          onClick={() => setActive("fun")}
        />

        <Card
          title="🏏 GT Headquarters"
          onClick={() => setActive("gt")}
        />

        <Card
          title="🧩 Riddle Hunt"
          onClick={() => setActive("riddle")}
        />

        <Card
          title="🎬 Nishtha Lore"
          onClick={() => setActive("lore")}
        />

        <Card
          title="👨‍👩‍👧‍👦 Family Wall"
          onClick={() => setActive("family")}
        />

        <Card
          title="🌟 Future Memories"
          onClick={() => setActive("future")}
        />

        <Card
          title="🏆 Achievement Centre"
          onClick={() => setActive("achievements")}
        />

<Card
  title="📅 Timeline"
  onClick={() => setActive("timeline")}
/>

<Card
  title="🎵 Soundtrack"
  onClick={() => setActive("soundtrack")}
/>

<Card
  title="🎁 Secret Vault"
  onClick={() => setActive("vault")}
/>

      </div>
    </div>
  );
}

function Card({
  title,
  onClick,
}: {
  title: string;
  onClick: () => void;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="bg-white/80 backdrop-blur p-8 rounded-3xl shadow-xl text-left border border-white"
    >
      <h2 className="text-xl font-semibold">
        {title}
      </h2>
    </motion.button>
  );

}
 
function PageWrapper({
  title,
  children,
  onBack,
}: {
  title: string;
  children: React.ReactNode;
  onBack: () => void;
}) {
  return (
    <div className="min-h-screen bg-stone-100 p-8">

      <button
        onClick={onBack}
        className="mb-6 bg-black text-white px-4 py-2 rounded-xl"
      >
        ← Back
      </button>

      <h1 className="text-4xl font-bold mb-8">
        {title}
      </h1>

      {children}

    </div>
  );
}