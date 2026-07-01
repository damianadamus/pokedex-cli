declare module "./chats.js" {
    export interface Chat {
        time: string;
        message: string;
    }

    export function log(chats: Chat[]): void;

    export const chats: Chat[];
}

export {};