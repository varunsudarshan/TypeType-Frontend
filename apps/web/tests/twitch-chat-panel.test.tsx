import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { TwitchChatPanelToggle } from "../src/components/twitch-chat-panel-toggle";
import { TwitchChatPanelContext, TwitchWatchLayout } from "../src/components/twitch-watch-layout";
import { m } from "../src/paraglide/messages.js";

test("a new Twitch watch page starts with chat visible and a button to hide it", () => {
  const html = renderToStaticMarkup(
    <TwitchWatchLayout chat={<p>Messages</p>}>
      <TwitchChatPanelToggle />
    </TwitchWatchLayout>,
  );

  expect(html).toContain('aria-controls="twitch-chat-panel"');
  expect(html).toContain('aria-expanded="true"');
  expect(html).toContain(`<span>${m.twitch_chat()}</span>`);
  expect(html).toContain(m.twitch_chat_hide());
  expect(html).toContain('id="twitch-chat-panel"');
  expect(html).toContain("Messages");
});

test("the button still offers to show chat when the panel is hidden", () => {
  const html = renderToStaticMarkup(
    <TwitchChatPanelContext value={{ open: false, toggle: () => undefined }}>
      <TwitchChatPanelToggle />
    </TwitchChatPanelContext>,
  );

  expect(html).toContain('aria-expanded="false"');
  expect(html).toContain(`<span>${m.twitch_chat()}</span>`);
  expect(html).toContain(m.twitch_chat_show());
});

test("a clip without a chat panel has no toggle", () => {
  expect(renderToStaticMarkup(<TwitchChatPanelToggle />)).toBe("");
});
