import { MessageSquare, MessageSquareOff } from "lucide-react";
import { type ReactElement, useContext } from "react";
import { m } from "../paraglide/messages.js";
import { TwitchChatPanelContext } from "./twitch-watch-layout";

export function TwitchChatPanelToggle(): ReactElement | null {
  const panel = useContext(TwitchChatPanelContext);
  if (!panel) return null;
  const { open, toggle } = panel;
  const label = open ? m.twitch_chat_hide() : m.twitch_chat_show();
  const Icon = open ? MessageSquareOff : MessageSquare;
  return (
    <button
      type="button"
      aria-controls="twitch-chat-panel"
      aria-expanded={open}
      aria-label={label}
      title={label}
      onClick={toggle}
      className="inline-flex min-h-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-border px-3 text-fg-muted text-sm transition-colors hover:bg-surface-strong hover:text-fg"
    >
      <Icon className="size-4" aria-hidden="true" />
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}
