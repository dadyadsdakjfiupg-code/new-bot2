const cooldowns = new Map();

export const setCooldown = (userId, command, time) => {
  if (!cooldowns.has(userId)) cooldowns.set(userId, new Map());
  cooldowns.get(userId).set(command, Date.now() + time);
};

export const getCooldown = (userId, command) => {
  if (!cooldowns.has(userId)) return 0;
  return cooldowns.get(userId).get(command) || 0;
};