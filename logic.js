const members = [
  { name: "Ali",   plan: "Gold",   fee: 5000, active: true  },
  { name: "Sara",  plan: "Silver", fee: 3500, active: false },
  { name: "Usman", plan: "Gold",   fee: 5000, active: true  },
  { name: "Hina",  plan: "Basic",  fee: 2000, active: true  },
  { name: "Bilal", plan: "Silver", fee: 3500, active: true  }
];

// 1. Names of active members (filter + map)
const activeNames = members
  .filter((m) => m.active)
  .map((m) => m.name);
console.log("Active members:", activeNames); // 4 names

// 2. Total fee of active members (reduce)
const totalFee = members
  .filter((m) => m.active)
  .reduce((sum, m) => sum + m.fee, 0);
console.log("Total active fee:", totalFee); // 15500

// 3. addMember returns a NEW array (spread); old array unchanged
function addMember(list, member) {
  return [...list, member];
}

const newList = addMember(members, { name: "Zara", plan: "Basic", fee: 2000, active: true });
console.log("Old length:", members.length);  // 5
console.log("New length:", newList.length);  // 6

// 4. async loadMembers: waits 1 second, returns the array
function loadMembers() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(members), 1000);
  });
}

async function main() {
  try {
    console.log("Loading members...");
    const data = await loadMembers();
    console.log("Loaded after 1 s:", data);
  } catch (err) {
    console.log("Error:", err);
  }
}

main();
