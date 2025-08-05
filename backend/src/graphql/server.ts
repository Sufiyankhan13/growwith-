import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';
import { Application } from 'express';
import { logger } from '@/utils/logger';

// Placeholder GraphQL schema
const typeDefs = `
  type Query {
    hello: String
    version: String
  }

  type Mutation {
    placeholder: String
  }
`;

// Placeholder resolvers
const resolvers = {
  Query: {
    hello: () => 'Hello from GrowWith GraphQL API!',
    version: () => '1.0.0',
  },
  Mutation: {
    placeholder: () => 'GraphQL mutations coming soon',
  },
};

export async function setupGraphQL(app: Application): Promise<void> {
  try {
    const server = new ApolloServer({
      typeDefs,
      resolvers,
      plugins: [
        // Proper shutdown for the HTTP server
        ApolloServerPluginDrainHttpServer({ httpServer: app }),
      ],
      introspection: process.env.NODE_ENV !== 'production',
      formatError: (error) => {
        logger.error('GraphQL Error:', error);
        return {
          message: error.message,
          code: error.extensions?.code,
          path: error.path,
        };
      },
    });

    await server.start();

    app.use(
      '/graphql',
      expressMiddleware(server, {
        context: async ({ req }) => {
          // Add authentication context here
          return {
            user: req.user,
            sessionId: req.sessionId,
          };
        },
      })
    );

    logger.info('GraphQL server configured at /graphql');
  } catch (error) {
    logger.error('Failed to setup GraphQL server:', error);
    throw error;
  }
}