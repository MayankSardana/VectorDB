import { ChromaClient } from "chromadb";
import readline from "readline";


const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});


function ask(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => resolve(answer));
  });
}

async function runChatbot() {
  const client = new ChromaClient();


  const collection = await client.getOrCreateCollection({
    name: "my_collection",
  });

  
  await collection.upsert({
    documents: [
      "This is a document about pineapple",
      "This is a document about oranges",
      "Earth revolves around the sun",
      "Mayank is Sardana",
      "I am AI Engineer , who loves to dance"
    ],
    ids: ["id1", "id2", "id4", "id5", "id6"],
  });


  const results = await collection.query({
    queryTexts: ["This is a query document about florida"],
    nResults: 2,
  });

  console.log("First Query Result:");
  console.log(results);


  await collection.add({
    ids: ["id7"],
    documents: ["Apple keeps the doctor away"],
    metadatas: [{ chapter: 3, verse: 16 }],
  });


  const result2 = await collection.query({
    queryTexts: ["What does apple do?"],
  });

  console.log("Second Query Result:");
  console.log(result2);


  while (true) {
    const start = await ask("Enter n = 1 to chat with bot (or anything else to quit): ");
    if (start !== "1") break;

    const query = await ask("Enter your search query: ");

    const searchResults = await collection.query({
      queryTexts: [query],
      nResults: 1,
    });

    console.log("🔍 Result:");
    console.dir(searchResults, { depth: null });
  }

  rl.close();
  console.log("Goodbye!");
}

runChatbot();
