// --- Timovi sa zastavama ---
const teams = {
  Letonija: { flag: "🇱🇻", group: "A" },
  Srbija: { flag: "🇷🇸", group: "A" },
  Turska: { flag: "🇹🇷", group: "A" },
  Portugal: { flag: "🇵🇹", group: "A" },

  Nemačka: { flag: "🇩🇪", group: "B" },
  Litvanija: { flag: "🇱🇹", group: "B" },
  Finska: { flag: "🇫🇮", group: "B" },
  Švedska: { flag: "🇸🇪", group: "B" },

  Grčka: { flag: "🇬🇷", group: "C" },
  Italija: { flag: "🇮🇹", group: "C" },
  Španija: { flag: "🇪🇸", group: "C" },
  Gruzija: { flag: "🇬🇪", group: "C" },
  Bosna: { flag: "🇧🇦", group: "C" }, // Dodata Bosna koja nedostaje

  Izrael: { flag: "🇮🇱", group: "D" },
  Poljska: { flag: "🇵🇱", group: "D" },
  Francuska: { flag: "🇫🇷", group: "D" },
  Slovenija: { flag: "🇸🇮", group: "D" },
};

// polozaj ekipa u grupama
const groupStandings = {
  grupaA: {
    1: teams.Turska,
    2: teams.Srbija,
    3: teams.Letonija,
    4: teams.Portugal,
  },
  grupaB: {
    1: teams.Nemačka,
    2: teams.Litvanija,
    3: teams.Finska,
    4: teams.Švedska,
  },
  grupaC: {
    1: teams.Grčka,
    2: teams.Italija,
    3: teams.Bosna,
    4: teams.Gruzija,
  },
  grupaD: {
    1: teams.Francuska,
    2: teams.Poljska,
    3: teams.Slovenija,
    4: teams.Izrael,
  },
};

// --- Generisanje osmine finala na osnovu grupnih plasmana ---
function generateRoundOf16() {
  return [
    {
      matchId: "match-1",
      team1: groupStandings.grupaA[1].name || "Turska",
      team2: groupStandings.grupaB[4].name || "Švedska",
      winner: null,
    },
    {
      matchId: "match-2",
      team1: groupStandings.grupaB[1].name || "Nemačka",
      team2: groupStandings.grupaA[4].name || "Portugal",
      winner: null,
    },
    {
      matchId: "match-3",
      team1: groupStandings.grupaB[2].name || "Litvanija",
      team2: groupStandings.grupaA[3].name || "Letonija",
      winner: null,
    },
    {
      matchId: "match-4",
      team1: groupStandings.grupaA[2].name || "Srbija",
      team2: groupStandings.grupaB[3].name || "Finska",
      winner: null,
    },
    {
      matchId: "match-5",
      team1: groupStandings.grupaC[1].name || "Grčka",
      team2: groupStandings.grupaD[4].name || "Izrael",
      winner: null,
    },
    {
      matchId: "match-6",
      team1: groupStandings.grupaD[2].name || "Poljska",
      team2: groupStandings.grupaC[3].name || "Bosna",
      winner: null,
    },
    {
      matchId: "match-7",
      team1: groupStandings.grupaC[2].name || "Italija",
      team2: groupStandings.grupaD[3].name || "Slovenija",
      winner: null,
    },
    {
      matchId: "match-8",
      team1: groupStandings.grupaD[1].name || "Francuska",
      team2: groupStandings.grupaC[4].name || "Gruzija",
      winner: null,
    },
  ];
}

// --- Podaci o turniru ---
let tournamentData = {
  roundOf16: [],
  quarterfinals: [
    { matchId: "qf-1", team1: null, team2: null, winner: null },
    { matchId: "qf-2", team1: null, team2: null, winner: null },
    { matchId: "qf-3", team1: null, team2: null, winner: null },
    { matchId: "qf-4", team1: null, team2: null, winner: null },
  ],
  semifinals: [
    { matchId: "sf-1", team1: null, team2: null, winner: null },
    { matchId: "sf-2", team1: null, team2: null, winner: null },
  ],
  finals: [{ matchId: "final", team1: null, team2: null, winner: null }],
};

// --- LocalStorage ---
function saveTournamentData() {
  localStorage.setItem("eurobasket2025", JSON.stringify(tournamentData));
}

function loadTournamentData() {
  const saved = localStorage.getItem("eurobasket2025");
  if (saved) {
    tournamentData = JSON.parse(saved);
  } else {
    // Ako nema sačuvanih podataka, generiši osmine finala
    tournamentData.roundOf16 = generateRoundOf16();
  }
}

// --- Render mečeva ---
function renderMatches(containerId, matches) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";

  matches.forEach((match) => {
    const matchEl = document.createElement("div");
    matchEl.className = "match";
    matchEl.id = match.matchId;

    const team1Class = match.winner === match.team1 ? "winner" : "";
    const team2Class = match.winner === match.team2 ? "winner" : "";

    matchEl.innerHTML = `
      <div class="team ${team1Class}">
        <span class="team-name">${
          match.team1 ? teams[match.team1].flag + " " + match.team1 : "?"
        }</span>
        ${
          match.team1
            ? `<button class="select-winner" data-match="${match.matchId}" data-team="${match.team1}">Izaberi pobednika</button>`
            : ""
        }
      </div>
      <div class="vs">VS</div>
      <div class="team ${team2Class}">
        <span class="team-name">${
          match.team2 ? teams[match.team2].flag + " " + match.team2 : "?"
        }</span>
        ${
          match.team2
            ? `<button class="select-winner" data-match="${match.matchId}" data-team="${match.team2}">Izaberi pobednika</button>`
            : ""
        }
      </div>
    `;
    container.appendChild(matchEl);
  });

  container.querySelectorAll(".select-winner").forEach((btn) => {
    btn.addEventListener("click", () => {
      const matchId = btn.getAttribute("data-match");
      const team = btn.getAttribute("data-team");
      selectWinner(matchId, team, containerId);
    });
  });
}

// --- Izbor pobednika ---
function selectWinner(matchId, team, roundId) {
  const roundKey = roundId === "round-of-16" ? "roundOf16" : roundId;
  const roundMatches = tournamentData[roundKey];
  const matchObj = roundMatches.find((m) => m.matchId === matchId);
  if (!matchObj) return;

  matchObj.winner = team;
  updateNextRound(roundKey, matchId, team);
  saveTournamentData();
  renderAllRounds();
}

// --- Prosleđivanje pobednika ---
function updateNextRound(currentRound, matchId, winner) {
  if (currentRound === "roundOf16") {
    const idx = parseInt(matchId.split("-")[1]) - 1;
    const qfIndex = Math.floor(idx / 2);
    const isFirst = idx % 2 === 0;
    if (isFirst) tournamentData.quarterfinals[qfIndex].team1 = winner;
    else tournamentData.quarterfinals[qfIndex].team2 = winner;
  } else if (currentRound === "quarterfinals") {
    const idx = parseInt(matchId.split("-")[1]) - 1;
    const sfIndex = Math.floor(idx / 2);
    const isFirst = idx % 2 === 0;
    if (isFirst) tournamentData.semifinals[sfIndex].team1 = winner;
    else tournamentData.semifinals[sfIndex].team2 = winner;
  } else if (currentRound === "semifinals") {
    if (matchId === "sf-1") tournamentData.finals[0].team1 = winner;
    else tournamentData.finals[0].team2 = winner;
  }
}

// --- Render svih rundi ---
function renderAllRounds() {
  renderMatches("round-of-16", tournamentData.roundOf16);
  renderMatches("quarterfinals", tournamentData.quarterfinals);
  renderMatches("semifinals", tournamentData.semifinals);
  renderMatches("finals", tournamentData.finals);
}

// --- Reset ---
function resetPredictions() {
  if (confirm("Da li ste sigurni da želite resetovati sva predviđanja?")) {
    tournamentData = {
      roundOf16: generateRoundOf16(),
      quarterfinals: [
        { matchId: "qf-1", team1: null, team2: null, winner: null },
        { matchId: "qf-2", team1: null, team2: null, winner: null },
        { matchId: "qf-3", team1: null, team2: null, winner: null },
        { matchId: "qf-4", team1: null, team2: null, winner: null },
      ],
      semifinals: [
        { matchId: "sf-1", team1: null, team2: null, winner: null },
        { matchId: "sf-2", team1: null, team2: null, winner: null },
      ],
      finals: [{ matchId: "final", team1: null, team2: null, winner: null }],
    };
    localStorage.removeItem("eurobasket2025");
    renderAllRounds();
  }
}

// --- Dodajemo imena timovima u groupStandings ---
function addTeamNamesToGroupStandings() {
  for (const group in groupStandings) {
    for (const position in groupStandings[group]) {
      const teamData = groupStandings[group][position];
      // Pronađi ime tima na osnovu reference
      for (const teamName in teams) {
        if (teams[teamName] === teamData) {
          teamData.name = teamName;
          break;
        }
      }
    }
  }
}

// --- Init ---
function init() {
  addTeamNamesToGroupStandings();
  loadTournamentData();
  renderAllRounds();
  document
    .getElementById("reset-btn")
    .addEventListener("click", resetPredictions);
}

document.addEventListener("DOMContentLoaded", init);
