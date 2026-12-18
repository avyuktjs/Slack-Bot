

import { App } from "@slack/bolt";
import { config } from "dotenv";
import { VercelReceiver } from "@vercel/slack-bolt";

config();

const receiver = new VercelReceiver({
    signingSecret: process.env.SIGNING_SECRET!,
});

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SIGNING_SECRET!,
    receiver,
    deferInitialization: true,
});

app.event("member_joined_channel", async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID) {
        await say(`<@${event.user}>`);
    }
});

app.message("hi", async ({ say }) => {
    const greet = "hello";
    await say(greet);
});

app.message("time", async ({ say }) => {
    const time = new Date().toLocaleTimeString();
    await say(`${time}`);
});

app.message("cat", async ({ say }) => {
    const fetchId = await fetch("https://cataas.com/cat?json=true");
    const getId = (await fetchId.json()) as { id: string };
    const id = getId.id;
    await say(`https://cataas.com/cat/${id}`);
});

app.command("/truth", async ({ ack, respond }) => {
    await ack();

    const fetchTruth = await fetch("https://api.truthordarebot.xyz/v1/truth");
    const truthData = (await fetchTruth.json()) as { question: string };

    await respond(`${truthData.question}`);
});

app.command("/dare", async ({ ack, respond }) => {
    await ack();

    const fetchDare = await fetch("https://api.truthordarebot.xyz/api/dare");
    const dareData = (await fetchDare.json()) as { question: string };

    await respond(`${dareData.question}`);
});

export default { fetch: receiver.fetch };

