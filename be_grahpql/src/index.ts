import express, { Application } from "express";
import cors from "cors";
import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { schema } from "./graphql";
import MongoLib from "./mongo";

const app: Application = express();  // <--- Cambiado a Application
app.use(cors());

const server = new ApolloServer({
    schema,
    introspection: true
})

async function start() {
    try {
        await new MongoLib().connect();
    } catch (error) {
        console.error("ERROR: Error to connect MongoDB. Stopping server...");
        console.error(error);
        process.exit(1);
    }

    const { url } = await startStandaloneServer(server, {
        listen: { port: 4000 },
    });

    console.log(`🚀 Server ready at ${url}`);
}

start();