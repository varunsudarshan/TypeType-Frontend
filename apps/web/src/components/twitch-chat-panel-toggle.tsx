import { MessageSquare } from "lucide-react";
import { type ReactElement, useContext } from "react";
import { m } from "../paraglide/messages.js";
import { TwitchChatPanelContext } from "./twitch-watch-layout";

export function TwitchChatPanelToggle(): ReactElement | null {
  const panel = useContext(TwitchChatPanelContext);
  if (!panel) return null;
  const { open, toggle } = panel;
  const label = open ? m.twitch_chat_hide() : m.twitch_chat_show();
  return (
    <button
      type="button"
      aria-controls="twitch-chat-panel"
      aria-expanded={open}
      aria-label={label}
      title={label}
      onClick={toggle}
      className="inline-flex min-h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg px-2.5 text-fg-muted text-sm transition-colors hover:bg-surface-strong hover:text-fg aria-expanded:bg-surface-strong aria-expanded:text-fg"
    >
      <MessageSquare className={open ? "size-4 text-[#a970ff]" : "size-4"} aria-hidden="true" />
      <span>{m.twitch_chat()}</span>
    </button>
  );
}
