# claude-pixel-bears

A pixel-art bear theme for Claude Code in the Claude desktop app.

![Light mode on the left, dark mode on the right](preview.png)

- **Light mode:** a bear with a honey jar under a beehive, a cub, bees and drifting clouds. Every two minutes or so another cub walks by.
- **Dark mode:** the same clearing at night, with a campfire, fireflies and the bears asleep.

The app's colors change too: rose and honey by day, plum and amber by night. The middle of the window stays calm so the conversation is easy to read, and the animation stops if your system asks for reduced motion.

## Install

In the desktop app, click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `Gorsera/claude-pixel-bears`, then **Add plugin**.

At the prompt of a terminal session:

```
/plugin install pixel-bears --marketplace Gorsera/claude-pixel-bears
```

From a shell:

```
claude plugin install pixel-bears --marketplace Gorsera/claude-pixel-bears
```

Start a new session to see the bears. The terminal itself doesn't draw themes.

## Turn it off

```
claude plugin disable pixel-bears@pixel-bears
```
