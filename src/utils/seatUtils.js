export const SECTION_DEFS = {
  ORCHESTRA: {
    id: 'orchestra',
    label: 'Orquesta',
    rows: ['A', 'B', 'C', 'D', 'E'],
    seatsPerRow: 10,
    searchPriority: 1,
  },
  LATERAL_LEFT: {
    id: 'lateral-izq',
    label: 'Lateral Izq.',
    rows: ['A', 'B', 'C', 'D'],
    seatsPerRow: 6,
    searchPriority: 2,
  },
  LATERAL_RIGHT: {
    id: 'lateral-der',
    label: 'Lateral Der.',
    rows: ['A', 'B', 'C', 'D'],
    seatsPerRow: 6,
    searchPriority: 2,
  },
  BALCONY_CENTER: {
    id: 'balcon-centro',
    label: 'Balcón',
    rows: ['F', 'G', 'H'],
    seatsPerRow: 12,
    searchPriority: 3,
  },
  BALCONY_LEFT: {
    id: 'balcon-izq',
    label: 'Balcón Izq.',
    rows: ['F', 'G'],
    seatsPerRow: 6,
    searchPriority: 3,
  },
  BALCONY_RIGHT: {
    id: 'balcon-der',
    label: 'Balcón Der.',
    rows: ['F', 'G'],
    seatsPerRow: 6,
    searchPriority: 3,
  },
};

export const MAX_SEATS_PER_ROW = Math.max(
  ...Object.values(SECTION_DEFS).map((s) => s.seatsPerRow)
);

export function generateSeats() {
  const occupiedIds = new Set([
    3, 7, 12, 18, 24, 29, 35, 41, 47, 52,
    58, 64, 70, 75, 81, 87, 93, 98, 104, 110,
    116, 122, 128, 134, 138, 144,
  ]);

  const seats = [];
  let idCounter = 1;

  for (const section of Object.values(SECTION_DEFS)) {
    for (const row of section.rows) {
      for (let num = 1; num <= section.seatsPerRow; num++) {
        seats.push({
          id: idCounter,
          section: section.id,
          row,
          number: num,
          occupied: occupiedIds.has(idCounter),
        });
        idCounter++;
      }
    }
  }

  return seats;
}

function buildCandidates(requestedCount) {
  const candidates = [];

  for (const section of Object.values(SECTION_DEFS)) {
    if (requestedCount > section.seatsPerRow) continue;

    const centerIdx = (section.rows.length - 1) / 2;
    section.rows.forEach((row, idx) => {
      candidates.push({
        sectionId: section.id,
        rowLabel: row,
        priority: section.searchPriority,
        distFromCenter: Math.abs(idx - centerIdx),
      });
    });
  }

  return candidates.sort((a, b) => {
    if (a.priority !== b.priority) return a.priority - b.priority;
    return a.distFromCenter - b.distFromCenter;
  });
}

function findFirstConsecutiveAvailable(rowSeats, count) {
  let streak = [];

  for (const seat of rowSeats) {
    if (!seat.occupied) {
      streak.push(seat.id);
      if (streak.length === count) return streak;
    } else {
      streak = [];
    }
  }

  return null;
}

function findAllConsecutiveBlocks(rowSeats, count) {
  const blocks = [];
  const runs = [];
  let current = [];

  for (const seat of rowSeats) {
    if (!seat.occupied) {
      current.push(seat.id);
    } else {
      if (current.length > 0) {
        runs.push(current);
        current = [];
      }
    }
  }
  if (current.length > 0) runs.push(current);

  for (const run of runs) {
    for (let i = 0; i <= run.length - count; i++) {
      blocks.push(run.slice(i, i + count));
    }
  }

  return blocks;
}

export function suggest(seats, requestedCount) {
  if (requestedCount <= 0 || requestedCount > MAX_SEATS_PER_ROW) return new Set();

  for (const { sectionId, rowLabel } of buildCandidates(requestedCount)) {
    const rowSeats = seats.filter((s) => s.section === sectionId && s.row === rowLabel);
    const found = findFirstConsecutiveAvailable(rowSeats, requestedCount);
    if (found) return new Set(found);
  }

  return new Set();
}

export function findAllSuggestions(seats, requestedCount) {
  if (requestedCount <= 0 || requestedCount > MAX_SEATS_PER_ROW) return [];

  const results = [];

  for (const { sectionId, rowLabel } of buildCandidates(requestedCount)) {
    const rowSeats = seats.filter((s) => s.section === sectionId && s.row === rowLabel);
    const blocks = findAllConsecutiveBlocks(rowSeats, requestedCount);
    for (const block of blocks) {
      results.push(new Set(block));
    }
  }

  return results;
}
