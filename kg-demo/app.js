// import { Neo4jGraph } from "langchain/graphs";
// import { ChatOpenAI } from "langchain/llm/openai"
// import { GraphCypherQAChain } from "langchain/chains/graph_qa/cypher";


// เชื่อม Neo4j
const graph = neo4j.driver({
    
})
// ({
//     url: process.env.NEO4J_URI,
//     username: process.env.NEO4J_USERNAME,
//     password: process.env.NEO4J_PASSWORD,
// })

// สร้าง LLM (ใช้ GPT-4o-mini)
const llm = new ChatOpenAI({
    model: "gpt-4o-mini",
    temperature: 0,
    apiKey: process.env.OPENAI_API_KEY
});

// Chain: แปลงคำถาม → Cypher → Query Neo4j
const chain = GraphCypherQAChain.fromLLM(llm, graph, { verbose: true })

const question = "ใครเป็นสมาชิกในวง nct127 บ้าง"
const answer = await chain.run(question)

console.log("Q:", question);
console.log("A:", answer)

