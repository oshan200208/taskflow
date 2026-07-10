const request = require('supertest');
const app = require('../server');
const db = require('../db');

// හැම ටෙස්ට් එකක්ම රන් වෙලා ඉවර වුණාම database connection එක වහන්න
afterAll(async () => {
  await db.end();
});

describe('Task API Automation Tests', () => {

  // 1. POST API එක ටෙස්ට් කිරීම (Create Task)
  it('should create a new task successfully', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({
        title: 'Learn Automation Pipeline'
      });

    // අපිට ලැබෙන response එක 201 (Created) ද කියලා බලනවා
    expect(res.statusCode).toEqual(201);
    // Response එකේ id එකක් සහ title එකක් තියෙනවද බලනවා
    expect(res.body).toHaveProperty('id');
    expect(res.body.title).toBe('Learn Automation Pipeline');
  });

  // 2. GET API එක ටෙස්ට් කිරීම (Get All Tasks)
  it('should fetch all tasks from database', async () => {
    const res = await request(app)
      .get('/api/tasks');

    // ලැබෙන response එක 200 OK ද කියලා බලනවා
    expect(res.statusCode).toEqual(200);
    // ලැබෙන දත්ත Array එකක් (ලැයිස්තුවක්) ද කියලා බලනවා
    expect(Array.isArray(res.body)).toBeTruthy();
  });

});