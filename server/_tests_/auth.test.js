import "dotenv/config";
import { describe, it, afterAll, expect, beforeAll } from "vitest";
import request from "supertest";
import app from "../src/app.js";
import prisma from "../src/config/prisma.js";
import crypto from "node:crypto";

const email = `test-${crypto.randomUUID()}@example.com`;
describe("POST /api/auth/register", () => {
  afterAll(async () => {
    await prisma.user.deleteMany({
      where: {
        email: {
          startsWith: "test-",
        },
      },
    });
    await prisma.$disconnect();
  });

  it("should register a new user and return user data with acesss token", async () => {
    const response = await request(app).post("/api/auth/register").send({
      name: "test user",
      email,
      password: "testpassword",
    })
    expect(response.status).toBe(201);
    expect(response.body).toMatchObject({
      success: true,
    });
    expect(response.body).toMatchObject({
      data: {
        user: {
          id: expect.any(String),
          name: "test user",
          email,
          role: "SALES_REP",
        },
        accessToken: expect.any(String),
      },
    });
  });
  it("should return 409 error if email is already registered", async () => {
    const response = await request(app).post("/api/auth/register").send({
      name: "test user",
      email,
      password: "testpassword",
      });
      expect(response.status).toBe(409);
      expect(response.body).toMatchObject({
        success: false,
      });
      expect(response.body).toMatchObject({
        message: "Email is already registered",
      });
    });
});




describe("POST /api/auth/login", () => {
    beforeAll(async () => {
        await request(app).post("/api/auth/register").send({
            name : "test user",
            email,
            password : "testpassword"
        })
    })
    afterAll(async () => {
        await prisma.user.deleteMany({
      where: {
        email: {
          startsWith: "test-",
        },
      },
    });
    await prisma.$disconnect();
    })

    it("should login a user and return user data with access token", async() => {
        const response = await request(app).post("/api/auth/login").send({
            email,
            password : "testpassword"
        })
        expect(response.status).toBe(200)
        expect(response.body).toMatchObject({
            success : true
        })
        expect(response.body).toMatchObject({
      data: {
        user: {
          id: expect.any(String),
          name: "test user",
          email,
          role: "SALES_REP",
        },
        accessToken: expect.any(String),
      },
    });
    })
})