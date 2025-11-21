import express, { Application } from "express";
import cors from "cors";
import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { schema } from "./graphql";
import MongoLib from "./mongo";
import { Db } from 'mongodb';

const app: Application = express();  // <--- Cambiado a Application
app.use(cors());

const server = new ApolloServer({
    schema,
    introspection: true
})

async function start() {
    let dbConnection: Db;
    try {
        dbConnection = await new MongoLib().connect();
        console.log("Connected successfully to mongo");
    } catch (error) {
        console.error("ERROR: Error to connect MongoDB. Stopping server...");
        console.error(error);
        process.exit(1);
    }

    const { url } = await startStandaloneServer(server, {
        listen: { port: 4000 },
        context: async ({ req, res }) => {
            return dbConnection;
        }
    });

    console.log(`🚀 Server ready at ${url}`);
}

start();