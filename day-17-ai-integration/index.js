import "dotenv/config";
import readline from "readline/promises";
import { ChatMistralAI } from "@langchain/mistralai";
import { createAgent, HumanMessage, tool } from "langchain";
import { TavilySearch } from "@langchain/tavily";
import * as z from "zod"

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const model = new ChatMistralAI({
  model: "mistral-small-latest",
});

const tavilyTool = new TavilySearch({
  maxResults:3,
})

const agent = new createAgent({
  model:model,
  tools: [tavilyTool]
})

const message = [];
while (true) {
  const userInput = await rl.question("You: ");

  const response = await agent.invoke({
    messages: [new HumanMessage(userInput)],
  });

  console.log("AI:", response.messages.at(-1).content);
}
rl.close();
