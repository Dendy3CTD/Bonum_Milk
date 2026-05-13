export type CommandType = "OPEN_SEAL" | "CLOSE_SEAL" | "PING";

export interface StoredCommand {
  id: number;
  command: CommandType;
  timestamp: string;
}

class CommandStore {
  private lastCommand: StoredCommand | null = null;

  setCommand(command: CommandType): StoredCommand {
    const stored: StoredCommand = {
      id: Date.now(),
      command,
      timestamp: new Date().toISOString(),
    };
    this.lastCommand = stored;
    return stored;
  }

  getCommand(): StoredCommand | null {
    return this.lastCommand;
  }
}

declare global {
  // eslint-disable-next-line no-var
  var __nemilkCommandStore: CommandStore | undefined;
}

export const commandStore = globalThis.__nemilkCommandStore ?? new CommandStore();

if (!globalThis.__nemilkCommandStore) {
  globalThis.__nemilkCommandStore = commandStore;
}
