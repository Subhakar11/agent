/**
 * distributeItems(items, agents)
 * Distribute `items` array across first 5 agents in `agents` array.
 * Items is array of objects. Agents is array of Agent documents.
 * Returns array of assignments: [{ agentId, items: [...] }, ...]
 */
function distributeItems(items, agents) {
  const targetCount = 5;
  if (agents.length < targetCount) {
    throw new Error(`Need at least ${targetCount} agents to distribute; found ${agents.length}`);
  }
  const agentsFive = agents.slice(0, targetCount);
  const total = items.length;
  const base = Math.floor(total / targetCount);
  let remainder = total % targetCount;

  const assignments = agentsFive.map((agent, idx) => {
    const extra = remainder > 0 ? 1 : 0;
    if (remainder > 0) remainder--;
    const count = base + extra;
    return { agent, count, items: [] };
  });

  // assign sequentially across assignments
  let cursor = 0;
  for (let i = 0; i < assignments.length; i++) {
    const count = assignments[i].count;
    assignments[i].items = items.slice(cursor, cursor + count);
    cursor += count;
  }

  // convert to final: { agentId, items }
  return assignments.map(a => ({
    agentId: a.agent._id,
    agentName: a.agent.name,
    items: a.items
  }));
}

module.exports = { distributeItems };
