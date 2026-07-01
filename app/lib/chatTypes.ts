export type ChatMessage = {
  id: string;
  from: string;
  text: string;
  time: string;
};

export const DEFAULT_CHAT_MESSAGES: ChatMessage[] = [
  { id: "1", from: "dispatcher", text: "Доброе утро! Маршрут загружен, выезжай в 08:00.", time: "07:55" },
  { id: "2", from: "driver", text: "Принял, выехал по графику.", time: "08:02" },
  { id: "3", from: "dispatcher", text: "На трассе М4 пробки — объедь через Батайск.", time: "10:15" },
  { id: "4", from: "driver", text: "Понял, перестраиваюсь.", time: "10:17" },
];
