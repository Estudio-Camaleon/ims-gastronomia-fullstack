import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import clientPromise from "./mongodb"; // Tu archivo de conexión a Mongo
import { MongoDBAdapter } from "@next-auth/mongodb-adapter";
import { NextAuthOptions } from "next-auth";

export const authOptions: NextAuthOptions = {
  adapter: MongoDBAdapter(clientPromise),
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const client = await clientPromise;
        const db = client.db();

        // 1. Buscamos el local en la colección "businesses"
        const business = await db.collection("businesses").findOne({
          email: credentials?.email,
        });

        if (!business) {
          throw new Error("No existe una cuenta con ese correo.");
        }

        // 2. Comparamos la contraseña con la que está en la DB
        const isValid = await bcrypt.compare(
          credentials!.password,
          business.password,
        );

        if (!isValid) {
          throw new Error("Contraseña incorrecta.");
        }

        // 3. Retornamos los datos que queremos guardar en la sesión
        return {
          id: business._id.toString(),
          email: business.email,
          name: business.config.businessName,
          config: business.config, // Esto viaja al frontend (colores, logo, etc.)
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.user = user;
      }
      return token;
    },
    async session({ session, token }: any) {
      session.user = token.user;
      return session;
    },
  },
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET,
};
