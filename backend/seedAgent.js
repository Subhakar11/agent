const mongoose = require('mongoose');
const Agent = require('./models/Agent'); // ✅ adjust path if your model is elsewhere

async function seed() {
  try {
    await mongoose.connect('url'); // or your Atlas URI

    await Agent.insertMany([
      { name: 'Agent 1', email: 'a1@test.com', phone: '1111111111',password: 'hashed' },
      { name: 'Agent 2', email: 'a2@test.com', phone: '2222222222',password: 'hashed' },
      { name: 'Agent 3', email: 'a3@test.com', phone: '3333333333',password: 'hashed' },
      { name: 'Agent 4', email: 'a4@test.com', phone: '4444444444' ,password: 'hashed'},
      { name: 'Agent 5', email: 'a5@test.com', phone: '5555555555',password: 'hashed' },
    ]);

    console.log('✅ Seeded 5 agents');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
