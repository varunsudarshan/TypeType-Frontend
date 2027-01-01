import { Activity, createContext, type ReactNode, useState } from "react";
import { useWatchLayoutStore } from "../stores/watch-layout-store";

type ChatPanel = { open: boolean; toggle: () => void };

export const TwitchChatPanelContext = createContext<ChatPanel | null>(null);

// The stage with the chat beside it; in cinema mode the stage takes the whole width and the chat moves under it.
export function TwitchWatchLayout({ children, chat }: { children: ReactNode; chat?: ReactNode }) {
  const [open, setOpen] = useState(true);
  const toggle = () => setOpen((visible) => !visible);
  const cinema = useWatchLayoutStore((state) => state.cinemaMode);
  return (
    <div
      className={cinema ? "flex flex-col gap-4" : "flex flex-col gap-4 lg:flex-row lg:items-start"}
    >
      <TwitchChatPanelContext value={chat ? { open, toggle } : null}>
        {children}
      </TwitchChatPanelContext>
      {chat && (
        // Pause chat subscriptions while hidden, keeping the composer draft intact.
        <Activity mode={open ? "visible" : "hidden"}>
          <aside
            id="twitch-chat-panel"
            className={
              cinema
                ? "h-[28rem] w-full"
                : "w-full lg:sticky lg:top-4 lg:h-[calc(100vh-6rem)] lg:w-96"
            }
          >
            {chat}
          </aside>
        </Activity>
      )}
    </div>
  );
}
